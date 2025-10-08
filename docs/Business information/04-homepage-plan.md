---
author: Frontend Development Team
owner: CTO
version: 1.1.0
status: ACTIVE
last_reviewed: '2025-09-18'
description: Documentation for Fibona project
category: content
---

# 🏠 **Homepage Section-by-Section Rebuild Plan**

## Executive Summary

This document provides essential information about the Fibona project.


**Based on Comprehensive Frontend Analysis & Documentation**  
**Version:** 1.0.0  
**Date:** January 9, 2025  
**Status:** Ready for Implementation

---

## 📊 **Current Homepage Analysis**

### **✅ Working Sections:**
- Hero Section (Basic structure)
- Services Section (Cards with icons)
- Case Studies Section (Basic cards)
- How We Work Section (Steps)
- Contact Section (Form integration)

### **🔧 Areas for Enhancement:**
- Typography system (inconsistent)
- Spacing and layout (basic containers)
- Visual hierarchy (limited design tokens)
- Interactive elements (basic buttons only)
- Responsive design (basic breakpoints)
- Performance (no optimizations)

---

## 🎯 **Section-by-Section Rebuild Strategy**

### **Phase 1: Foundation & Typography (30 minutes)**

#### **1.1 Enhanced Typography System**
```typescript
CURRENT: Basic heading classes
TARGET: Design system typography

// Create enhanced typography components
packages/ui/src/components/typography.tsx
- Heading (H1-H6, Display variants)
- Text (Body, Lead, Caption)
- Design token integration
```text

#### **1.2 Layout System**
```typescript
CURRENT: Manual container classes
TARGET: Layout component system

// Create layout components
packages/ui/src/components/layout.tsx
- Container (responsive widths)
- Stack (vertical/horizontal spacing)
- Grid (responsive grid system)
```text

**✅ Deliverable:** Enhanced typography and layout foundation

---

### **Phase 2: Hero Section Enhancement (45 minutes)**

#### **2.1 Current Hero Structure:**
```tsx
// apps/web/src/app/[locale]/page.tsx lines 110-149
<section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 lg:py-32">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto text-center">
      {/* Basic headline + CTA buttons */}
    </div>
  </div>
</section>
```text

#### **2.2 Enhanced Hero Target:**
```tsx
<section className="hero-section">
  <Container size="lg">
    <Stack spacing="xl" align="center">
      <Heading variant="display-1" align="center">
        {currentContent.hero.headline}
      </Heading>
      <Text variant="lead" align="center" maxWidth="3xl">
        {currentContent.hero.subheadline}
      </Text>
      <Stack direction="horizontal" spacing="md" justify="center">
        <Button variant="primary" size="lg" iconAfter={<ArrowRight />}>
          {currentContent.hero.cta1}
        </Button>
        <Button variant="secondary" size="lg">
          {currentContent.hero.cta2}
        </Button>
      </Stack>
    </Stack>
  </Container>
</section>
```text

**Enhancements:**
- ✅ Design system typography
- ✅ Consistent spacing tokens
- ✅ Enhanced button variants
- ✅ Responsive layout system
- ✅ Better visual hierarchy

**✅ Deliverable:** Modern, design-system-based hero section

---

### **Phase 3: Services Section Enhancement (45 minutes)**

#### **3.1 Current Services Structure:**
```tsx
// Basic card grid with icons
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Basic cards with manual styling */}
</div>
```text

#### **3.2 Enhanced Services Target:**
```tsx
<section className="services-section">
  <Container size="lg">
    <Stack spacing="xl">
      <Heading variant="display-2" align="center">
        {currentContent.services.title}
      </Heading>
      <Grid cols={{base: 1, md: 2, lg: 3}} gap="lg">
        {currentContent.services.items.map((service, index) => (
          <Card key={index} variant="elevated" interactive padding="lg">
            <Stack spacing="md" align="start">
              <div className="service-icon">
                <ServiceIcon icon={serviceIcons[index]} />
              </div>
              <Stack spacing="sm">
                <Heading variant="heading-3">{service.title}</Heading>
                <Text variant="caption" color="muted">{service.subtitle}</Text>
                <Text variant="body">{service.description}</Text>
              </Stack>
              <Button variant="ghost" size="sm" iconAfter={<ArrowRight />}>
                Learn More
              </Button>
            </Stack>
          </Card>
        ))}
      </Grid>
    </Stack>
  </Container>
</section>
```text

**Enhancements:**
- ✅ Enhanced Card component with variants
- ✅ Grid system for responsive layout  
- ✅ Consistent spacing tokens
- ✅ Interactive hover states
- ✅ Better typography hierarchy
- ✅ Micro-interactions

**✅ Deliverable:** Professional services showcase with enhanced UX

---

### **Phase 4: Case Studies Section Enhancement (30 minutes)**

#### **4.1 Enhanced Case Studies Target:**
```tsx
<section className="case-studies-section">
  <Container size="lg">
    <Stack spacing="xl">
      <Stack spacing="md" align="center">
        <Heading variant="display-2" align="center">
          {currentContent.caseStudies.title}
        </Heading>
        <Text variant="lead" align="center" color="muted">
          Real businesses, real results, real impact
        </Text>
      </Stack>
      <Grid cols={{base: 1, lg: 2}} gap="lg">
        {currentContent.caseStudies.items.map((study, index) => (
          <Card key={index} variant="outlined" interactive padding="lg">
            <Stack spacing="md">
              <div className="case-study-header">
                <Badge variant="secondary">{study.category}</Badge>
              </div>
              <Heading variant="heading-3">{study.title}</Heading>
              <Text variant="lead" color="primary">{study.result}</Text>
              <Button variant="link" iconAfter={<ArrowRight />}>
                Read Case Study
              </Button>
            </Stack>
          </Card>
        ))}
      </Grid>
    </Stack>
  </Container>
</section>
```text

**Enhancements:**
- ✅ Badge components for categories
- ✅ Enhanced result highlighting
- ✅ Improved card interactions
- ✅ Better content hierarchy

**✅ Deliverable:** Compelling case studies with clear value proposition

---

### **Phase 5: Process Section Enhancement (30 minutes)**

#### **5.1 Enhanced Process Target:**
```tsx
<section className="process-section">
  <Container size="lg">
    <Stack spacing="xl">
      <Heading variant="display-2" align="center">
        {currentContent.howWeWork.title}
      </Heading>
      <Grid cols={{base: 1, md: 2, lg: 4}} gap="lg">
        {currentContent.howWeWork.steps.map((step, index) => (
          <Card key={index} variant="ghost" padding="lg">
            <Stack spacing="md" align="center">
              <div className="step-number">
                <Badge variant="primary" size="lg">{step.number}</Badge>
              </div>
              <Stack spacing="sm" align="center">
                <Heading variant="heading-4" align="center">
                  {step.title}
                </Heading>
                <Text variant="body" align="center" color="muted">
                  {step.description}
                </Text>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Grid>
    </Stack>
  </Container>
</section>
```text

**Enhancements:**
- ✅ Numbered badge system
- ✅ Better visual flow
- ✅ Enhanced spacing
- ✅ Process visualization

**✅ Deliverable:** Clear process visualization with professional design

---

### **Phase 6: Contact Section Enhancement (30 minutes)**

#### **6.1 Enhanced Contact Target:**
```tsx
<section className="contact-section">
  <Container size="md">
    <Stack spacing="xl">
      <Stack spacing="md" align="center">
        <Heading variant="display-2" align="center">
          Ready to Start Your Growth Journey?
        </Heading>
        <Text variant="lead" align="center" color="muted">
          Let's discuss how we can help you achieve measurable results
        </Text>
      </Stack>
      <Card variant="elevated" padding="xl">
        <ContactForm />
      </Card>
    </Stack>
  </Container>
</section>
```text

**Enhancements:**
- ✅ Enhanced ContactForm component (already working)
- ✅ Better section framing
- ✅ Professional presentation

**✅ Deliverable:** Professional contact section with working form

---

## 🛠️ **Implementation Plan**

### **Step 1: Create Enhanced Components (60 minutes)**
```bash
# 1. Typography System
touch packages/ui/src/components/typography.tsx
# Components: Heading, Text, Display

# 2. Layout System  
touch packages/ui/src/components/layout.tsx
# Components: Container, Stack, Grid

# 3. Badge System
touch packages/ui/src/components/badge.tsx
# Component: Badge with variants

# 4. Update index.ts exports
```text

### **Step 2: Homepage Section Rebuild (90 minutes)**
```bash
# Update homepage with enhanced components
apps/web/src/app/[locale]/page.tsx

# Test each section as we build:
# http://localhost:3000/en
# http://localhost:3000/fa (RTL testing)
```text

### **Step 3: Testing & Refinement (30 minutes)**
```bash
# Visual testing
# Responsive testing  
# RTL/LTR testing
# Performance check
```text

---

## 🎯 **Success Metrics**

### **Before vs After:**

**Typography:**
- Before: Inconsistent heading classes
- After: Design system typography with variants

**Layout:**
- Before: Manual container/grid classes
- After: Component-based responsive layout

**Components:**
- Before: Basic cards and buttons
- After: Enhanced cards with variants and interactions

**Performance:**
- Before: Basic responsive design
- After: Optimized layout with design tokens

**User Experience:**
- Before: Basic functionality
- After: Professional presentation with micro-interactions

---

## 🚀 **Ready to Start Implementation!**

**Current Status:** ✅ Analysis complete, plan ready  
**Next Action:** Choose starting phase  
**Recommended:** Start with Phase 1 (Typography & Layout foundation)

**Would you like to:**
1. 🎯 **Start with Typography System** (Recommended - 30 mins)
2. 🏗️ **Jump to Hero Section Enhancement** (Visual impact)
3. 🎨 **Create Layout Components First** (Foundation)
4. 📝 **See detailed component specifications**
5. 🚀 **Start implementation immediately**

Let's build your homepage section by section with professional design system integration! 🎨
