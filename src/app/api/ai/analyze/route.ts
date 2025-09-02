import { NextRequest, NextResponse } from "next/server";

type Intake = Record<string, unknown>;

type AnalysisResult = {
  maxHomePrice: string;
  recommendedLoans: string[];
  barriers: string[];
  advice90Days: string[];
  explanation: string;
};

async function analyzeBankStatements(userEmail: string): Promise<string> {
  try {
    // In a real implementation, this would:
    // 1. Get the uploaded bank statement files from Firebase Storage
    // 2. Use OpenAI Vision API to extract text from PDFs/images
    // 3. Analyze spending patterns, income verification, etc.
    
    // For now, return a placeholder that indicates we'd analyze uploaded files
    return "Bank statement analysis pending - documents uploaded for manual review. When OCR is implemented, this will include detailed spending patterns, income verification, and financial behavior analysis.";
  } catch (error) {
    console.error("Bank statement analysis failed:", error);
    return "Bank statement analysis not available.";
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { intake: Intake; bankSummary?: string };
    const apiKey = process.env.OPENAI_API_KEY;
    const intake = body.intake ?? {};
    // Get bank statement analysis 
    const bankSummary = body.bankSummary || await analyzeBankStatements("user");

    if (!apiKey) {
      console.warn("OPENAI_API_KEY is missing. Using fallback analysis.");
      return NextResponse.json(await fallbackAnalysis(intake));
    }

    const prompt = buildPrompt(intake, bankSummary);

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    const text = await resp.text();
    if (!resp.ok) {
      console.error("OpenAI API error:", text);
      return NextResponse.json(await fallbackAnalysis(intake));
    }

    const data = JSON.parse(text);
    const content = data.choices?.[0]?.message?.content || "";

    // Parse the AI response using improved parsing functions
    const result: AnalysisResult = {
      maxHomePrice: extractHomePrice(content),
      recommendedLoans: extractRecommendedLoans(content),
      barriers: extractBarriers(content),
      advice90Days: extractActionSteps(content),
      explanation: content,
    };

    return NextResponse.json(result);
  } catch (err: unknown) {
    console.error("Failed to analyze:", err);
    const intake = await req.json().then(body => body.intake).catch(() => ({}));
    return NextResponse.json(await fallbackAnalysis(intake));
  }
}

function buildPrompt(intake: Intake, bankSummary: string): string {
  const basic = (intake.basic as Record<string, unknown>) || {};
  const emp = (intake.employment as Record<string, unknown>) || {};
  const credit = (intake.credit as Record<string, unknown>) || {};
  const debts = (intake.debts as Record<string, unknown>) || {};
  const assets = (intake.assets as Record<string, unknown>) || {};

  const otherIncomeTotal = ((emp.other_incomes as unknown[]) || []).reduce((sum: number, inc: unknown) => 
    sum + (Number((inc as Record<string, unknown>)?.monthly_amount) || 0), 0);

  // Calculate monthly expenses EXCLUDING current housing (since mortgage will replace rent)
  const nonHousingExpenses = [
    debts.monthly_auto_payments,
    debts.monthly_credit_card_payments,
    debts.monthly_student_loan_payments,
    debts.monthly_childcare_or_support,
    debts.other_recurring_expenses,
    debts.monthly_food_groceries,
    debts.monthly_utilities_internet,
    debts.monthly_transportation,
    debts.monthly_healthcare,
    debts.monthly_subscriptions_digital,
  ].reduce((s: number, v: unknown) => s + (Number(v) || 0), 0);
  
  const currentHousingCost = Number(debts.monthly_housing_cost || 0);

  const netIncome = Number(emp.monthly_net_income || 0);
  const grossIncome = Number(emp.monthly_gross_income || 0);
  

function extractHomePrice(content: string): string {
  // Look for "Home price range:" or "Monthly mortgage payment:"
  const homePriceMatch = content.match(/Home price range:\s*\$?([\d,\s\-–$]+)/i);
  if (homePriceMatch) {
    return homePriceMatch[1].trim();
  }
  
  // Fallback: look for any price range pattern
  const priceRangeMatch = content.match(/\$[\d,]+\s*[-–]\s*\$[\d,]+/);
  if (priceRangeMatch) {
    return priceRangeMatch[0];
  }
  
  return "Contact for personalized estimate";
}

function extractRecommendedLoans(content: string): string[] {
  // Look for common loan types mentioned in the content
  const loans = [];
  if (content.toLowerCase().includes('conventional')) loans.push('Conventional');
  if (content.toLowerCase().includes('fha')) loans.push('FHA');
  if (content.toLowerCase().includes('va loan') || content.toLowerCase().includes(' va ')) loans.push('VA');
  if (content.toLowerCase().includes('usda')) loans.push('USDA');
  if (content.toLowerCase().includes('jumbo')) loans.push('Jumbo');
  
  return loans.length > 0 ? loans : ['Conventional', 'FHA'];
}

function extractActionSteps(content: string): string[] {
  const steps: string[] = [];
  
  // Look for numbered action steps
  const actionSection = content.match(/\*\*Action Steps:\*\*([\s\S]*?)(?:\n\n|$)/i);
  if (actionSection) {
    const lines = actionSection[1].split('\n');
    for (const line of lines) {
      const match = line.match(/^\d+\.\s*(.+)/);
      if (match) {
        steps.push(match[1].trim());
      }
    }
  }
  
  return steps.length > 0 ? steps : [
    "Review your budget and expenses",
    "Start building down payment savings",
    "Get pre-qualified with multiple lenders"
  ];
}

function extractBarriers(content: string): string[] {
  const barriers: string[] = [];
  
  if (content.toLowerCase().includes('limited cash flow') || content.toLowerCase().includes('tight budget')) {
    barriers.push('Limited monthly cash flow after expenses');
  }
  if (content.toLowerCase().includes('down payment') && content.toLowerCase().includes('low')) {
    barriers.push('Down payment savings below recommended amount');
  }
  if (content.toLowerCase().includes('debt') && content.toLowerCase().includes('high')) {
    barriers.push('High debt-to-income ratio');
  }
  
  return barriers;
}

async function fallbackAnalysis(intake: Intake): Promise<AnalysisResult> {
  const emp = (intake.employment as Record<string, unknown>) || {};
  const debts = (intake.debts as Record<string, unknown>) || {};
  const assets = (intake.assets as Record<string, unknown>) || {};
  const lifestyle = (intake as Record<string, unknown>).lifestyle || {};
  const futureEvents = (intake as Record<string, unknown>).future_events || {};
  
  const netIncome = Number(emp.monthly_net_income || 0);
  const grossIncome = Number(emp.monthly_gross_income || 0);
  
  // Calculate NON-HOUSING monthly expenses (current housing will be replaced by mortgage)
  const nonHousingExpenses = [
    debts.monthly_auto_payments,
    debts.monthly_credit_card_payments,
    debts.monthly_student_loan_payments,
    debts.monthly_childcare_or_support,
    debts.other_recurring_expenses,
    debts.monthly_food_groceries,
    debts.monthly_utilities_internet,
    debts.monthly_transportation,
    debts.monthly_healthcare,
    debts.monthly_subscriptions_digital,
  ].reduce((sum: number, expense: unknown) => sum + (Number(expense) || 0), 0);
  
  const currentHousingCost = Number(debts.monthly_housing_cost || 0);
  const availableForMortgage = netIncome - nonHousingExpenses;
  
  // Conservative affordability: 60-75% of available income for mortgage (after non-housing expenses)
  const conservativeMortgage = Math.min(availableForMortgage * 0.60, netIncome * 0.25);
  const aggressiveMortgage = Math.min(availableForMortgage * 0.75, netIncome * 0.30);
  
  // Adjust based on lifestyle preferences
  let recommendedMortgage = conservativeMortgage;
  if ((lifestyle as Record<string, unknown>).willing_to_cut_discretionary && !(lifestyle as Record<string, unknown>).travel_regularly) {
    recommendedMortgage = aggressiveMortgage;
  }
  
  // Rough home price calculation (payment * 200 for 30yr loan estimate)
  const conservativePrice = recommendedMortgage * 200;
  const aggressivePrice = aggressiveMortgage * 200;
  const bankMaxPrice = (grossIncome * 0.43) * 200; // Traditional DTI approach
  
  const downPayment = Number(assets.current_down_payment_savings || 0);
  
  // Build explanation based on new format
  const explanation = `💡 Based on your personal finances, here's what you can actually afford:

**Safe Affordability (Recommended):**
• Monthly mortgage payment: $${Math.round(recommendedMortgage).toLocaleString()}
• Home price range: $${Math.round(conservativePrice).toLocaleString()} - $${Math.round(aggressivePrice).toLocaleString()}

**Reason Why:** Your net income is $${netIncome.toLocaleString()}/month with $${nonHousingExpenses.toLocaleString()} in non-housing expenses (your current $${currentHousingCost.toLocaleString()} rent/mortgage gets replaced by the new mortgage). This leaves $${availableForMortgage.toLocaleString()} available for your mortgage payment. ${(futureEvents as Record<string, unknown>).expecting_child_dependent ? 'Planning for a child will add expenses. ' : ''}${(lifestyle as Record<string, unknown>).travel_regularly ? 'You value travel, so we kept housing costs conservative. ' : ''}${(lifestyle as Record<string, unknown>).willing_to_cut_discretionary ? 'You\'re willing to reduce discretionary spending, allowing for a higher payment. ' : ''}

**Bank Max Approval (for comparison):**
• Up to $${Math.round((grossIncome * 0.43) - nonHousingExpenses).toLocaleString()}/month
• Home price: ~$${Math.round(bankMaxPrice).toLocaleString()}
• Why higher: Banks use gross income and don't account for your lifestyle preferences or future plans.

**Monthly Budget Breakdown:**
• Recommended mortgage: $${Math.round(recommendedMortgage).toLocaleString()}
• Non-housing expenses: $${nonHousingExpenses.toLocaleString()}
• Available for savings/discretionary: $${Math.round(Math.max(0, netIncome - nonHousingExpenses - recommendedMortgage)).toLocaleString()}

**Action Steps:**
1. ${downPayment < conservativePrice * 0.2 ? `Save $${Math.round((conservativePrice * 0.2) - downPayment).toLocaleString()} more for 20% down payment` : 'Great down payment savings - you\'re ready!'}
2. ${nonHousingExpenses > netIncome * 0.5 ? 'Consider reducing non-housing expenses to improve affordability' : 'Your expense ratio looks manageable'}
3. Get pre-qualified with multiple lenders to compare actual rates and terms`;
  
  return {
    maxHomePrice: `$${Math.round(conservativePrice).toLocaleString()} - $${Math.round(aggressivePrice).toLocaleString()}`,
    recommendedLoans: ["Conventional", "FHA"],
    barriers: availableForMortgage < 500 ? ["Limited monthly cash flow available for mortgage"] : [],
    advice90Days: [
      downPayment < conservativePrice * 0.2 ? "Build up down payment savings" : "Down payment looks good",
      nonHousingExpenses > netIncome * 0.5 ? "Reduce non-housing expenses" : "Continue current spending habits",
      "Get pre-qualified with multiple lenders"
    ],
    explanation
  };
}
