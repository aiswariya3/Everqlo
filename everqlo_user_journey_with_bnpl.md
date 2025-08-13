# Everqlo E-commerce "To Be" User Journey with BNPL Integration

## Overview
This document outlines the enhanced user journey for Everqlo e-commerce site visitors, incorporating Buy Now, Pay Later (BNPL) payment options to provide customers with flexible payment solutions.

## User Journey Map

### Phase 1: Discovery & Awareness
**Touchpoint:** Homepage/Landing Page

**User Actions:**
- Lands on Everqlo homepage
- Views promotional banners highlighting BNPL availability
- Notices "Buy Now, Pay Later Available" messaging

**System Actions:**
- Display BNPL promotional content
- Show example payment splits (e.g., "4 payments of $25")

**User Emotions:** Curious, Interested
**Pain Points:** None at this stage

---

### Phase 2: Product Exploration
**Touchpoint:** Product Catalog/Search Results

**User Actions:**
- Browses product categories or uses search
- Views product listings with price information
- Sees BNPL payment options displayed alongside regular pricing

**System Actions:**
- Display products with BNPL payment breakdown
- Show "Starting at $X/month" or "4 payments of $Y"
- Highlight eligible products for BNPL

**User Emotions:** Engaged, Considering options
**Pain Points:** None

---

### Phase 3: Product Detail Review
**Touchpoint:** Product Detail Page (PDP)

**User Actions:**
- Reviews detailed product information
- Examines BNPL payment schedule prominently displayed
- Selects product variations (size, color, etc.)
- Clicks "Add to Cart"

**System Actions:**
- Prominently display BNPL option near price
- Show payment schedule: "4 payments of $X, starting today"
- Calculate BNPL amounts dynamically based on product variants

**User Emotions:** Interested, Calculating affordability
**Pain Points:** May need to understand BNPL terms

---

### Phase 4: Cart Review
**Touchpoint:** Shopping Cart

**User Actions:**
- Reviews cart contents and total amount
- Sees total BNPL payment breakdown for entire cart
- May adjust quantities or remove items
- Proceeds to checkout

**System Actions:**
- Display cart total with BNPL payment options
- Show updated payment schedules as cart changes
- Provide clear BNPL eligibility indicators

**User Emotions:** Confident, Planning purchase
**Pain Points:** None

---

### Phase 5: Checkout Initiation
**Touchpoint:** Checkout Page - Guest/Login

**User Actions:**
- Chooses to checkout as guest or login to existing account
- Enters shipping information
- Proceeds to payment method selection

**System Actions:**
- Streamlined checkout process
- Maintain BNPL availability visibility

**User Emotions:** Focused, Ready to purchase
**Pain Points:** Standard checkout friction

---

### Phase 6: Payment Method Selection
**Touchpoint:** Checkout Page - Payment Section

**User Actions:**
- Reviews available payment methods
- Selects BNPL option from payment methods
- Clicks on preferred BNPL provider (if multiple available)

**System Actions:**
- Display BNPL alongside traditional payment methods
- Show BNPL logos and payment schedule preview
- Provide "Learn More" links for BNPL terms

**User Emotions:** Decisive, Excited about payment flexibility
**Pain Points:** May need reassurance about BNPL process

---

### Phase 7: BNPL Authentication & Verification
**Touchpoint:** BNPL Provider Platform/Modal

**User Actions:**
- **New BNPL Users:**
  - Enters personal information (name, email, phone)
  - Provides date of birth for eligibility check
  - Enters mobile phone number for verification
  - Agrees to BNPL terms and conditions
  
- **Returning BNPL Users:**
  - Logs in with existing credentials
  - Confirms identity

**System Actions:**
- Redirect to BNPL provider or show embedded modal
- Perform real-time eligibility assessment
- Process identity verification
- Generate secure session

**User Emotions:** Slightly anxious (first-time), Confident (returning)
**Pain Points:** Form completion, waiting for approval

---

### Phase 8: SMS Verification Process
**Touchpoint:** BNPL Provider Platform + Mobile Device

**User Actions:**
- Receives SMS with 6-digit verification code
- Returns to BNPL platform/modal
- Enters the 6-digit code in verification field
- Submits verification

**System Actions:**
- Send SMS verification code to provided phone number
- Validate entered verification code
- Complete phone number verification
- Proceed to credit assessment

**User Emotions:** Engaged, Following process
**Pain Points:** Potential SMS delays, code entry errors

---

### Phase 9: BNPL Approval & Plan Selection
**Touchpoint:** BNPL Provider Platform

**User Actions:**
- Reviews instant approval decision
- Selects preferred payment plan (if options available)
- Reviews payment schedule and due dates
- Confirms BNPL payment method
- Authorizes first payment

**System Actions:**
- Display approval status (typically instant)
- Show available payment plans
- Present clear payment schedule with dates
- Process authorization for first installment

**User Emotions:** Relief (if approved), Satisfaction with payment terms
**Pain Points:** Potential rejection (rare), understanding payment terms

---

### Phase 10: Return to Everqlo & Order Confirmation
**Touchpoint:** Everqlo Checkout Completion

**User Actions:**
- Automatically redirected back to Everqlo
- Reviews final order summary with BNPL payment details
- Confirms order placement
- Provides any additional shipping preferences

**System Actions:**
- Seamlessly receive user back from BNPL provider
- Display order confirmation with BNPL payment schedule
- Process order for fulfillment
- Generate order confirmation number

**User Emotions:** Accomplished, Satisfied with purchase
**Pain Points:** None

---

### Phase 11: Order Confirmation & Communication
**Touchpoint:** Email/SMS Notifications

**User Actions:**
- Receives and reviews order confirmation email from Everqlo
- Receives BNPL payment schedule from BNPL provider
- Saves important information for future reference

**System Actions:**
- Send comprehensive order confirmation with shipping details
- BNPL provider sends payment schedule and account information
- Set up automated payment reminders

**User Emotions:** Informed, Prepared for upcoming payments
**Pain Points:** None

---

### Phase 12: Post-Purchase Payment Management
**Touchpoint:** BNPL Provider App/Website + Email/SMS Reminders

**User Actions:**
- Receives payment reminders before due dates
- Manages payment methods in BNPL account
- Makes payments according to schedule
- May make early payments if desired

**System Actions:**
- Send automated payment reminders (email/SMS)
- Process scheduled payments automatically
- Provide payment management dashboard
- Handle any payment issues or modifications

**User Emotions:** Responsible, In control of payments
**Pain Points:** Remembering payment dates, managing multiple BNPL accounts

---

### Phase 13: Order Fulfillment & Delivery
**Touchpoint:** Shipping Updates + Product Delivery

**User Actions:**
- Receives shipping notifications
- Tracks package delivery
- Receives and inspects product
- Continues with BNPL payment schedule

**System Actions:**
- Provide tracking information
- Ensure timely delivery
- No impact on BNPL payments regardless of delivery timing

**User Emotions:** Anticipation, Satisfaction upon delivery
**Pain Points:** Standard shipping concerns

---

## Key BNPL Integration Points

### Technical Requirements
- Seamless integration with BNPL provider APIs
- Real-time eligibility checking
- Secure data transmission
- Mobile-responsive BNPL flows
- SMS verification system integration

### User Experience Considerations
- Clear BNPL value proposition throughout journey
- Transparent payment terms and schedules
- Minimal friction in BNPL signup process
- Consistent branding between Everqlo and BNPL provider
- Easy return to Everqlo after BNPL completion

### Business Benefits
- Increased conversion rates
- Higher average order values
- Reduced cart abandonment
- Access to customers who prefer installment payments
- Competitive advantage in payment flexibility

## Success Metrics
- BNPL adoption rate
- Conversion rate improvement
- Average order value increase
- Customer satisfaction scores
- Payment completion rates
- Reduced cart abandonment rate

## Risk Mitigation
- Clear communication of BNPL terms
- Robust fraud prevention
- Customer education about responsible spending
- Strong customer support for BNPL-related inquiries
- Compliance with financial regulations

---

*This user journey map represents the enhanced "To Be" state for Everqlo e-commerce platform with integrated BNPL functionality, designed to provide customers with flexible payment options while maintaining a smooth and trustworthy shopping experience.*
