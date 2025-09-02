import { z } from "zod";

export const basicInfoSchema = z.object({
  full_legal_name: z.string().min(2, "Name is required"),
  email: z.string().email(),
  mobile_number: z.string().min(7),
  current_address_street: z.string().min(2),
  current_address_city: z.string().min(2),
  current_address_state: z.string().min(2),
  current_address_zip: z.string().min(3),
  date_of_birth: z.string(),
  citizenship_status: z.enum([
    "US_CITIZEN",
    "PERMANENT_RESIDENT",
    "VISA_HOLDER",
    "OTHER",
  ]),
  marital_status: z.enum(["SINGLE", "MARRIED", "DIVORCED", "WIDOWED"]),
  has_coborrower: z.boolean(),
  coborrower: z
    .object({
      full_legal_name: z.string().min(2),
      email: z.string().email(),
      mobile_number: z.string().min(7),
      date_of_birth: z.string(),
    })
    .optional(),
});

export const employmentIncomeSchema = z.object({
  employment_status: z.enum([
    "EMPLOYED",
    "SELF_EMPLOYED",
    "RETIRED",
    "UNEMPLOYED",
    "OTHER",
  ]),
  job_title: z.string().optional().nullable(),
  employer_name: z.string().optional().nullable(),
  years_at_current_job: z.number().min(0).max(80).default(0),
  monthly_gross_income: z.number().min(0),
  monthly_net_income: z.number().min(0).default(0), // Take-home after taxes/deductions
  has_other_income: z.boolean().default(false),
  other_incomes: z
    .array(
      z.object({
        type: z.string().min(1),
        monthly_amount: z.number().min(0),
      })
    )
    .optional(),
});

export const creditProfileSchema = z.object({
  estimated_credit_score_range: z.enum([
    "BELOW_580",
    "_580_619",
    "_620_679",
    "_680_739",
    "_740_PLUS",
  ]),
  had_bankruptcy_or_foreclosure_7y: z.boolean(),
  has_major_debts_in_collections: z.boolean(),
});

export const debtsExpensesSchema = z.object({
  monthly_housing_cost: z.number().min(0),
  monthly_auto_payments: z.number().min(0),
  monthly_credit_card_payments: z.number().min(0),
  monthly_student_loan_payments: z.number().min(0),
  monthly_childcare_or_support: z.number().min(0),
  other_recurring_expenses: z.number().min(0).default(0),
  // Detailed lifestyle expenses
  monthly_food_groceries: z.number().min(0).default(0),
  monthly_utilities_internet: z.number().min(0).default(0),
  monthly_transportation: z.number().min(0).default(0), // fuel, public transport, car insurance, maintenance
  monthly_healthcare: z.number().min(0).default(0), // premiums + out-of-pocket
  monthly_subscriptions_digital: z.number().min(0).default(0),
});

export const assetsDownPaymentSchema = z.object({
  current_down_payment_savings: z.number().min(0),
  funds_location: z.array(
    z.enum([
      "CHECKING_SAVINGS",
      "INVESTMENT_ACCOUNT",
      "RETIREMENT_ACCOUNT",
      "GIFT",
      "NOT_YET_SAVED",
    ])
  ),
  other_assets: z.string().optional().nullable(),
});

export const lifestylePrioritiesSchema = z.object({
  travel_regularly: z.boolean().default(false),
  maintain_dining_entertainment: z.boolean().default(false),
  willing_to_cut_discretionary: z.boolean().default(false),
});

export const futureLifeEventsSchema = z.object({
  planned_major_expenses_2_5y: z.string().optional().nullable(), // wedding, tuition, renovations
  expecting_child_dependent: z.boolean().default(false),
  anticipate_job_change_relocation: z.boolean().default(false),
});

export const purchaseIntentSchema = z.object({
  working_with_realtor: z.boolean().default(false),
  started_touring_homes: z.boolean().default(false),
  home_picked_or_under_contract: z.boolean().default(false),
  spoken_to_lenders_60d: z.boolean().default(false),
  estimated_home_price_range: z.string().optional().nullable(),
  property_type: z.enum([
    "SINGLE_FAMILY",
    "CONDO",
    "MULTI_UNIT",
    "TOWNHOUSE",
    "OTHER",
  ]).default("SINGLE_FAMILY"),
  timeline_to_purchase: z.enum([
    "WITHIN_30D",
    "_1_3M",
    "_3_6M",
    "_6M_PLUS",
  ]).default("_3_6M"),
  dependent_on_selling_current_home: z.boolean().default(false),
});

export const homeSearchDetailsSchema = z.object({
  property_type: z.enum([
    "SINGLE_FAMILY",
    "CONDO_TOWNHOUSE",
    "MULTI_FAMILY",
    "MANUFACTURED_HOME",
    "LAND_ONLY",
  ]),
  occupancy: z.enum([
    "FIRST_HOME",
    "PRIMARY_RESIDENCE",
    "SECOND_HOME",
    "INVESTMENT",
  ]),
  target_purchase_price_min: z.number().min(0),
  target_purchase_price_max: z.number().min(0),
  target_area: z.string().min(2),
  timeline: z.enum([
    "WITHIN_1M",
    "_1_3M",
    "_3_6M",
    "_6_12M",
    "JUST_RESEARCHING",
  ]),
});

export const loanPreferencesSchema = z.object({
  loan_type_interest: z.array(
    z.enum(["FHA", "CONVENTIONAL", "VA", "USDA", "JUMBO", "NOT_SURE"])
  ),
  preferred_loan_term: z.enum(["_30Y", "_15Y", "ARM", "NOT_SURE"]),
});

export const uploadsSchema = z.object({
  bank_statements_files: z.any().optional(),
  pay_stub_files: z.any().optional(),
});

export const consentSubmissionSchema = z.object({
  agree_contacted_by_lenders: z
    .boolean()
    .refine((v) => v === true, { message: "Consent required" }),
  certify_info_is_accurate: z
    .boolean()
    .refine((v) => v === true, { message: "Certification required" }),
});

export const preapprovalIntakeSchema = z.object({
  basic: basicInfoSchema,
  employment: employmentIncomeSchema,
  credit: creditProfileSchema,
  debts: debtsExpensesSchema,
  assets: assetsDownPaymentSchema,
  lifestyle: lifestylePrioritiesSchema,
  future_events: futureLifeEventsSchema,
  purchase_intent: purchaseIntentSchema,
  uploads: uploadsSchema.optional(),
  consent: consentSubmissionSchema,
});

export type PreapprovalIntake = z.infer<typeof preapprovalIntakeSchema>;


