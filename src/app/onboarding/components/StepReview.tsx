"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import type { PreapprovalIntake } from "@/models/onboarding";
import { Card, Section, Input, Currency, Select, Checkbox } from "./ui";

export default function StepReview() {
  const { data, setData, uploadedFiles, next, prev } = useOnboarding();

  return (
    <Card title="Review & Edit" subtitle="Please review and edit your information before proceeding">
      <Section title="Basic Information">
        <div className="grid md:grid-cols-2 gap-3">
          <Input 
            label="Full Legal Name" 
            value={data.basic.full_legal_name} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, full_legal_name: e.target.value } }))} 
          />
          <Input 
            label="Email Address" 
            value={data.basic.email} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, email: e.target.value } }))} 
          />
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <Input 
            label="Mobile Number" 
            value={data.basic.mobile_number} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, mobile_number: e.target.value } }))} 
          />
          <Input 
            label="Date of Birth" 
            type="date" 
            value={data.basic.date_of_birth} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, date_of_birth: e.target.value } }))} 
          />
        </div>
        <Input 
          label="Street Address" 
          value={data.basic.current_address_street} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_street: e.target.value } }))} 
        />
        <div className="grid md:grid-cols-3 gap-3">
          <Input 
            label="City" 
            value={data.basic.current_address_city} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_city: e.target.value } }))} 
          />
          <Input 
            label="State" 
            value={data.basic.current_address_state} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_state: e.target.value } }))} 
          />
          <Input 
            label="Zip Code" 
            value={data.basic.current_address_zip} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_zip: e.target.value } }))} 
          />
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          <Select 
            label="Citizenship Status" 
            value={data.basic.citizenship_status} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, citizenship_status: e.target.value as PreapprovalIntake["basic"]["citizenship_status"] } }))}
          >
            <option value="US_CITIZEN">U.S. Citizen</option>
            <option value="PERMANENT_RESIDENT">Permanent Resident</option>
            <option value="VISA_HOLDER">Visa Holder</option>
            <option value="OTHER">Other</option>
          </Select>
          <Select 
            label="Marital Status" 
            value={data.basic.marital_status} 
            onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, marital_status: e.target.value as PreapprovalIntake["basic"]["marital_status"] } }))}
          >
            <option value="SINGLE">Single</option>
            <option value="MARRIED">Married</option>
            <option value="DIVORCED">Divorced</option>
            <option value="WIDOWED">Widowed</option>
          </Select>
        </div>
        <Checkbox 
          label="Applying with a co-borrower?" 
          checked={data.basic.has_coborrower} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, has_coborrower: e.currentTarget?.checked || false } }))} 
        />
      </Section>

      <Section title="Employment & Income">
        <Select 
          label="Employment Status" 
          value={data.employment.employment_status} 
          onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, employment_status: e.target.value as PreapprovalIntake["employment"]["employment_status"] } }))}
        >
          <option value="EMPLOYED">Employed</option>
          <option value="SELF_EMPLOYED">Self-employed</option>
          <option value="RETIRED">Retired</option>
          <option value="UNEMPLOYED">Unemployed</option>
          <option value="OTHER">Other</option>
        </Select>
        <div className="grid md:grid-cols-2 gap-3">
          <Input 
            label="Job Title" 
            value={data.employment.job_title ?? ""} 
            onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, job_title: e.target.value } }))} 
          />
          <Input 
            label="Employer Name" 
            value={data.employment.employer_name ?? ""} 
            onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, employer_name: e.target.value } }))} 
          />
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <Currency 
            label="Monthly Gross Income" 
            value={String(data.employment.monthly_gross_income)} 
            onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, monthly_gross_income: Number(e.target.value) } }))} 
          />
          <Currency 
            label="Monthly Net Income (Take-home)" 
            value={String(data.employment.monthly_net_income)} 
            onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, monthly_net_income: Number(e.target.value) } }))} 
          />
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <Input 
            label="Years at Current Job" 
            type="number" 
            value={String(data.employment.years_at_current_job)} 
            onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, years_at_current_job: Number(e.target.value) } }))} 
          />
        </div>
        <Checkbox 
          label="Other Income Sources?" 
          checked={data.employment.has_other_income} 
          onChange={(e) => setData((d) => ({ ...d, employment: { ...d.employment, has_other_income: e.currentTarget?.checked || false } }))} 
        />
        {data.employment.has_other_income && data.employment.other_incomes && data.employment.other_incomes.length > 0 && (
          <div className="grid gap-2">
            <div className="text-sm" style={{ color: "var(--text-secondary)" }}>Other Income Sources:</div>
            {data.employment.other_incomes.map((income, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-2">
                <Input 
                  label={`Income Type ${idx + 1}`} 
                  value={income.type} 
                  onChange={(e) => {
                    const newIncomes = [...(data.employment.other_incomes ?? [])];
                    newIncomes[idx] = { ...newIncomes[idx], type: e.target.value };
                    setData((d) => ({ ...d, employment: { ...d.employment, other_incomes: newIncomes } }));
                  }} 
                />
                <Currency 
                  label={`Monthly Amount ${idx + 1}`} 
                  value={String(income.monthly_amount)} 
                  onChange={(e) => {
                    const newIncomes = [...(data.employment.other_incomes ?? [])];
                    newIncomes[idx] = { ...newIncomes[idx], monthly_amount: Number(e.target.value) };
                    setData((d) => ({ ...d, employment: { ...d.employment, other_incomes: newIncomes } }));
                  }} 
                />
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="Credit Profile">
        <Select 
          label="Estimated Credit Score Range" 
          value={data.credit.estimated_credit_score_range} 
          onChange={(e) => setData((d) => ({ ...d, credit: { ...d.credit, estimated_credit_score_range: e.target.value as PreapprovalIntake["credit"]["estimated_credit_score_range"] } }))}
        >
          <option value="BELOW_580">Below 580</option>
          <option value="_580_619">580–619</option>
          <option value="_620_679">620–679</option>
          <option value="_680_739">680–739</option>
          <option value="_740_PLUS">740+</option>
        </Select>
        <Checkbox 
          label="Any bankruptcies or foreclosures in past 7 years?" 
          checked={data.credit.had_bankruptcy_or_foreclosure_7y} 
          onChange={(e) => setData((d) => ({ ...d, credit: { ...d.credit, had_bankruptcy_or_foreclosure_7y: e.currentTarget?.checked || false } }))} 
        />
        <Checkbox 
          label="Any major debts in collections?" 
          checked={data.credit.has_major_debts_in_collections} 
          onChange={(e) => setData((d) => ({ ...d, credit: { ...d.credit, has_major_debts_in_collections: e.currentTarget?.checked || false } }))} 
        />
      </Section>

      <Section title="Monthly Debts & Expenses">
        <div className="grid md:grid-cols-2 gap-3">
          <Currency 
            label="Monthly Housing Cost" 
            value={String(data.debts.monthly_housing_cost)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_housing_cost: Number(e.target.value) } }))} 
          />
          <Currency 
            label="Monthly Auto Payments" 
            value={String(data.debts.monthly_auto_payments)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_auto_payments: Number(e.target.value) } }))} 
          />
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <Currency 
            label="Monthly Credit Card Payments" 
            value={String(data.debts.monthly_credit_card_payments)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_credit_card_payments: Number(e.target.value) } }))} 
          />
          <Currency 
            label="Monthly Student Loan Payments" 
            value={String(data.debts.monthly_student_loan_payments)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_student_loan_payments: Number(e.target.value) } }))} 
          />
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <Currency 
            label="Monthly Childcare/Support Payments" 
            value={String(data.debts.monthly_childcare_or_support)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_childcare_or_support: Number(e.target.value) } }))} 
          />
          <Currency 
            label="Other Recurring Expenses" 
            value={String(data.debts.other_recurring_expenses)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, other_recurring_expenses: Number(e.target.value) } }))} 
          />
        </div>
        <div className="pt-4">
          <h4 className="text-sm font-medium mb-3" style={{ color: "var(--text-primary)" }}>
            Lifestyle & Living Expenses
          </h4>
          <div className="grid md:grid-cols-2 gap-3">
            <Currency 
              label="Monthly Food & Groceries" 
              value={String(data.debts.monthly_food_groceries)} 
              onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_food_groceries: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Utilities & Internet" 
              value={String(data.debts.monthly_utilities_internet)} 
              onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_utilities_internet: Number(e.target.value) } }))} 
            />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <Currency 
              label="Transportation" 
              value={String(data.debts.monthly_transportation)} 
              onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_transportation: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Healthcare" 
              value={String(data.debts.monthly_healthcare)} 
              onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_healthcare: Number(e.target.value) } }))} 
            />
          </div>
          <Currency 
            label="Subscriptions & Digital Services" 
            value={String(data.debts.monthly_subscriptions_digital)} 
            onChange={(e) => setData((d) => ({ ...d, debts: { ...d.debts, monthly_subscriptions_digital: Number(e.target.value) } }))} 
          />
        </div>
      </Section>

      <Section title="Assets & Down Payment">
        <Currency 
          label="Current Down Payment Savings" 
          value={String(data.assets.current_down_payment_savings)} 
          onChange={(e) => setData((d) => ({ ...d, assets: { ...d.assets, current_down_payment_savings: Number(e.target.value) } }))} 
        />
        <div className="grid gap-2">
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>Fund Sources:</div>
          {[
            { value: "CHECKING_SAVINGS", label: "Checking/Savings" },
            { value: "INVESTMENT_ACCOUNT", label: "Investment Account" },
            { value: "RETIREMENT_ACCOUNT", label: "Retirement Account" },
            { value: "GIFT", label: "Gift from family/friend" },
            { value: "NOT_YET_SAVED", label: "Not yet saved" },
          ].map((option) => (
            <Checkbox
              key={option.value}
              label={option.label}
              checked={data.assets.funds_location.includes(option.value as typeof data.assets.funds_location[number])}
              onChange={(e) => {
                const isChecked = e.currentTarget?.checked || false;
                const currentLocations = data.assets.funds_location;
                let newLocations;
                
                if (isChecked) {
                  newLocations = [...currentLocations, option.value];
                } else {
                  newLocations = currentLocations.filter(loc => loc !== option.value);
                }
                
                setData((d) => ({ 
                  ...d, 
                  assets: { 
                    ...d.assets, 
                    funds_location: newLocations as typeof data.assets.funds_location 
                  } 
                }));
              }}
            />
          ))}
        </div>
        <Input 
          label="Other Assets" 
          value={data.assets.other_assets ?? ""} 
          onChange={(e) => setData((d) => ({ ...d, assets: { ...d.assets, other_assets: e.target.value } }))} 
          placeholder="Describe any other significant assets..."
        />
      </Section>

      <Section title="Lifestyle Priorities">
        <div className="space-y-3">
          <Checkbox
            label="Travel regularly"
            checked={data.lifestyle.travel_regularly}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              lifestyle: { 
                ...d.lifestyle, 
                travel_regularly: e.currentTarget?.checked || false 
              } 
            }))}
          />
          <Checkbox
            label="Maintain dining out / entertainment spending"
            checked={data.lifestyle.maintain_dining_entertainment}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              lifestyle: { 
                ...d.lifestyle, 
                maintain_dining_entertainment: e.currentTarget?.checked || false 
              } 
            }))}
          />
          <Checkbox
            label="Willing to cut discretionary spending for larger mortgage"
            checked={data.lifestyle.willing_to_cut_discretionary}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              lifestyle: { 
                ...d.lifestyle, 
                willing_to_cut_discretionary: e.currentTarget?.checked || false 
              } 
            }))}
          />
        </div>
      </Section>

      <Section title="Future Life Events">
        <div className="space-y-3">
          <Input
            label="Planned major expenses (next 2-5 years)"
            value={data.future_events.planned_major_expenses_2_5y || ""}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              future_events: { 
                ...d.future_events, 
                planned_major_expenses_2_5y: e.target.value 
              } 
            }))}
            placeholder="e.g., Wedding, tuition, renovations"
          />
          <Checkbox
            label="Expecting child or dependent"
            checked={data.future_events.expecting_child_dependent}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              future_events: { 
                ...d.future_events, 
                expecting_child_dependent: e.currentTarget?.checked || false 
              } 
            }))}
          />
          <Checkbox
            label="Anticipate job change or relocation"
            checked={data.future_events.anticipate_job_change_relocation}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              future_events: { 
                ...d.future_events, 
                anticipate_job_change_relocation: e.currentTarget?.checked || false 
              } 
            }))}
          />
        </div>
      </Section>

      <Section title="Purchase Intent & Stage">
        <div className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <Checkbox
              label="Working with realtor"
              checked={data.purchase_intent.working_with_realtor}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  working_with_realtor: e.currentTarget?.checked || false 
                } 
              }))}
            />
            <Checkbox
              label="Started touring homes"
              checked={data.purchase_intent.started_touring_homes}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  started_touring_homes: e.currentTarget?.checked || false 
                } 
              }))}
            />
            <Checkbox
              label="Home picked or under contract"
              checked={data.purchase_intent.home_picked_or_under_contract}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  home_picked_or_under_contract: e.currentTarget?.checked || false 
                } 
              }))}
            />
            <Checkbox
              label="Spoken to lenders (60 days)"
              checked={data.purchase_intent.spoken_to_lenders_60d}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  spoken_to_lenders_60d: e.currentTarget?.checked || false 
                } 
              }))}
            />
          </div>
          <Input
            label="Estimated home price range"
            value={data.purchase_intent.estimated_home_price_range || ""}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              purchase_intent: { 
                ...d.purchase_intent, 
                estimated_home_price_range: e.target.value 
              } 
            }))}
            placeholder="e.g., $400k - $550k"
          />
          <div className="grid md:grid-cols-2 gap-3">
            <Select
              label="Property Type"
              value={data.purchase_intent.property_type}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  property_type: e.target.value as "SINGLE_FAMILY" | "CONDO" | "TOWNHOUSE" | "MULTI_UNIT" | "OTHER" 
                } 
              }))}
            >
              <option value="SINGLE_FAMILY">Single-family home</option>
              <option value="CONDO">Condo</option>
              <option value="TOWNHOUSE">Townhouse</option>
              <option value="MULTI_UNIT">Multi-unit property</option>
              <option value="OTHER">Other</option>
            </Select>
            <Select
              label="Timeline to Purchase"
              value={data.purchase_intent.timeline_to_purchase}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  timeline_to_purchase: e.target.value as "WITHIN_30D" | "_1_3M" | "_3_6M" | "_6M_PLUS" 
                } 
              }))}
            >
              <option value="WITHIN_30D">Within 30 days</option>
              <option value="_1_3M">1–3 months</option>
              <option value="_3_6M">3–6 months</option>
              <option value="_6M_PLUS">6+ months</option>
            </Select>
          </div>
          <Checkbox
            label="Dependent on selling current home first"
            checked={data.purchase_intent.dependent_on_selling_current_home}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              purchase_intent: { 
                ...d.purchase_intent, 
                dependent_on_selling_current_home: e.currentTarget?.checked || false 
              } 
            }))}
          />
        </div>
      </Section>

      <Section title="Uploaded Documents">
        <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {uploadedFiles.length > 0 ? (
            <div>
              <strong>{uploadedFiles.length} file(s) uploaded:</strong>
              <ul className="mt-1 space-y-1">
                {uploadedFiles.map((file, idx) => (
                  <li key={idx} className="flex justify-between items-center">
                    <span>• {file.name}</span>
                    <span className="text-xs">({(file.size / 1024 / 1024).toFixed(1)} MB)</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            "No documents uploaded. You can go back to upload documents if needed."
          )}
        </div>
      </Section>

      <div className="p-4 rounded" style={{ backgroundColor: "var(--surface-muted)" }}>
        <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
          <strong>Review Complete:</strong> Please verify all information is accurate. You can edit any field above before proceeding to the final consent step.
        </div>
      </div>

      <div className="flex justify-between">
        <button className="btn-ghost h-[42px] px-4" onClick={prev}>
          Back to Upload
        </button>
        <button className="btn-primary h-[42px] px-4" onClick={next}>
          Continue to Consent
        </button>
      </div>
    </Card>
  );
}