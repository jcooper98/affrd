import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    maxMonthlyMortgage: "$3,250",
    priceRange: "$450k – $520k",
    explanation:
      "Based on your income, typical expenses, and a conservative interest rate, this range balances comfort and risk. Adjust savings or debts to increase purchasing power.",
  });
}


