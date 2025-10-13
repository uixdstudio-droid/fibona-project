# Visual Regression Testing Guide

**Status**: Ready to Configure  
**Recommended Tool**: Chromatic  
**Alternative**: Percy, Applitools, or reg-suit  
**Last Updated**: October 13, 2025

---

## 🎯 Overview

Visual regression testing automatically detects visual changes in your UI components by capturing and comparing screenshots across builds.

### Why Visual Regression Testing?

- **Catch Unintended Changes**: Detect CSS bugs before they reach production
- **Review UI Changes**: Visual diff for every component change
- **Prevent Regressions**: Ensure fixes don't break other components
- **Faster QA**: Automated visual testing across all stories
- **Historical Record**: Visual changelog of your design system

---

## 🚀 Option 1: Chromatic (Recommended)

**Why Chromatic?**
- Built specifically for Storybook
- Free tier available (5,000 snapshots/month)
- Integrated with GitLab CI/CD
- Automated baseline management
- Supports parallel testing
- Team collaboration features

### Setup Steps

#### 1. Install Chromatic

```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
pnpm add -D chromatic
```

#### 2. Sign Up & Get Project Token

1. Go to https://www.chromatic.com
2. Sign in with your GitLab account
3. Create a new project
4. Copy your project token

#### 3. Add to GitLab CI/CD Variables

In GitLab: Settings → CI/CD → Variables

Add:
- **Key**: `CHROMATIC_PROJECT_TOKEN`
- **Value**: Your project token from Chromatic
- **Protected**: ✓
- **Masked**: ✓

#### 4. Update `.gitlab-ci.yml`

Add this job to your pipeline:

```yaml
visual-regression:chromatic:
  stage: test
  image: node:$NODE_VERSION
  dependencies:
    - install:frontend
  before_script:
    - npm install -g pnpm
  script:
    - pnpm chromatic --project-token=$CHROMATIC_PROJECT_TOKEN --exit-zero-on-changes
  only:
    - main
    - develop
    - merge_requests
  allow_failure: true  # Don't block pipeline on visual changes
```

#### 5. Run Locally (First Time)

```bash
pnpm chromatic --project-token=YOUR_TOKEN
```

This will:
- Build your Storybook
- Upload stories to Chromatic
- Capture snapshots of all 125 stories
- Create baselines for future comparisons

#### 6. Add NPM Script

Add to `package.json`:

```json
{
  "scripts": {
    "chromatic": "chromatic --exit-zero-on-changes"
  }
}
```

---

## 🔄 Workflow

### On Every Push

1. GitLab CI runs `visual-regression:chromatic` job
2. Chromatic captures snapshots of all stories
3. Compares with baseline
4. Reports visual changes

### Review Process

1. Open Chromatic dashboard
2. Review visual diffs
3. **Accept** changes (updates baseline)
4. **Deny** changes (requires fixes)

### Merge Request Integration

Chromatic automatically comments on GitLab MRs with:
- Number of changes detected
- Link to review changes
- Pass/fail status

---

## 🎨 Option 2: Percy (Alternative)

**Why Percy?**
- Free tier: 5,000 snapshots/month
- Multi-browser testing
- Responsive breakpoint testing
- Good GitLab integration

### Setup

```bash
pnpm add -D @percy/cli @percy/storybook
```

Add to `.gitlab-ci.yml`:

```yaml
visual-regression:percy:
  stage: test
  image: node:$NODE_VERSION
  dependencies:
    - install:frontend
  before_script:
    - npm install -g pnpm
  script:
    - pnpm percy storybook:ci
  only:
    - main
    - develop
    - merge_requests
  allow_failure: true
```

Environment variables needed:
- `PERCY_TOKEN`: Your Percy project token

---

## 🔧 Option 3: reg-suit (Self-Hosted)

**Why reg-suit?**
- Free and open-source
- Self-hosted (no external service)
- S3 storage support
- Full control over data

### Setup

```bash
pnpm add -D reg-suit storycap
```

Configure `regconfig.json`:

```json
{
  "core": {
    "workingDir": ".reg",
    "actualDir": "screenshots",
    "thresholdRate": 0,
    "addIgnore": true,
    "ximgdiff": {
      "invocationType": "client"
    }
  },
  "plugins": {
    "reg-keygen-git-hash-plugin": true,
    "reg-publish-s3-plugin": {
      "bucketName": "your-bucket-name"
    }
  }
}
```

---

## 📊 Current Storybook Coverage

With 125 stories across 10 components, visual regression testing will provide:

- **125 snapshots** per build
- **10 component views** with all variants
- **Multi-viewport testing**: Mobile, tablet, desktop
- **State coverage**: Default, hover, active, disabled, loading

---

## 🎯 Recommended Configuration

### Chromatic Configuration

Create `.chromatic.json`:

```json
{
  "projectId": "your-project-id",
  "buildScriptName": "build-storybook",
  "exitZeroOnChanges": true,
  "exitOnceUploaded": true,
  "autoAcceptChanges": "main",
  "ignoreLastBuildOnBranch": "develop"
}
```

### Baseline Strategy

**Main Branch**: Auto-accept changes (source of truth)
```yaml
- pnpm chromatic --auto-accept-changes main
```

**Feature Branches**: Require manual review
```yaml
- pnpm chromatic --exit-zero-on-changes
```

**Merge Requests**: Run but don't block
```yaml
allow_failure: true
```

---

## 🔍 Testing Strategy

### What to Test

✅ **All component variants**: Primary, secondary, outline, etc.  
✅ **All sizes**: sm, md, lg  
✅ **All states**: Default, hover, active, disabled, loading  
✅ **Responsive layouts**: Mobile, tablet, desktop  
✅ **Theme variations**: Light, dark (if applicable)  
✅ **RTL layouts**: Persian language support  

### What to Exclude

❌ **External APIs**: Mock data for consistency  
❌ **Random data**: Use fixed data in stories  
❌ **Animations**: Capture end states  
❌ **Third-party content**: Can cause flaky tests  

---

## 📈 Success Metrics

### Coverage Goals

- ✅ **100% Component Coverage**: All 10 components tested
- ✅ **125+ Snapshots**: All stories captured
- ✅ **Multi-Viewport**: 3+ breakpoints tested
- ⏳ **Cross-Browser**: Desktop + mobile browsers
- ⏳ **Theme Coverage**: Light + dark modes

### Performance

- **Build Time**: ~3-5 minutes for 125 snapshots
- **Storage**: ~10-20 MB per build
- **Monthly Quota**: 5,000 snapshots (free tier)
- **Retention**: 3 months history

---

## 🛠️ Implementation Checklist

### Phase 1: Setup (30 minutes)
- [ ] Choose tool (Chromatic recommended)
- [ ] Install package
- [ ] Sign up for service
- [ ] Get project token
- [ ] Add to GitLab CI/CD variables
- [ ] Test locally

### Phase 2: CI Integration (15 minutes)
- [ ] Add job to `.gitlab-ci.yml`
- [ ] Configure baseline strategy
- [ ] Test on feature branch
- [ ] Verify MR integration

### Phase 3: Team Onboarding (30 minutes)
- [ ] Document review process
- [ ] Train team on accepting/denying changes
- [ ] Set up notifications
- [ ] Establish workflows

### Phase 4: Optimization (30 minutes)
- [ ] Configure ignore patterns
- [ ] Set up automatic baselines
- [ ] Optimize snapshot count
- [ ] Monitor quota usage

---

## 💡 Quick Start (Chromatic)

### 1. Install
```bash
pnpm add -D chromatic
```

### 2. Run First Build
```bash
npx chromatic --project-token=YOUR_TOKEN
```

### 3. Add to GitLab CI

```yaml
# Add to .gitlab-ci.yml under 'test' stage
visual-regression:
  stage: test
  image: node:$NODE_VERSION
  dependencies:
    - install:frontend
  before_script:
    - npm install -g pnpm
  script:
    - pnpm chromatic --project-token=$CHROMATIC_PROJECT_TOKEN --exit-zero-on-changes
  only:
    - main
    - develop
    - merge_requests
  allow_failure: true
```

### 4. Add GitLab Variable
- Settings → CI/CD → Variables
- Add `CHROMATIC_PROJECT_TOKEN`

### 5. Push and Watch
```bash
git push
```

Check your GitLab pipeline and Chromatic dashboard!

---

## 📚 Resources

- **Chromatic**: https://www.chromatic.com/docs
- **Percy**: https://docs.percy.io
- **reg-suit**: https://github.com/reg-viz/reg-suit
- **Storybook Testing**: https://storybook.js.org/docs/vue/writing-tests/visual-testing

---

## 🎊 Benefits for Fibona

With 125 stories across 10 components:

1. **Prevent UI Bugs**: Catch visual regressions automatically
2. **Faster Reviews**: Visual diffs in merge requests
3. **Design Confidence**: Changes are tracked and reviewable
4. **Team Alignment**: Everyone sees visual changes
5. **Historical Record**: Visual changelog of the design system

**Estimated Setup Time**: 1-2 hours  
**Long-Term Value**: Prevents countless hours of manual QA  
**Cost**: Free tier sufficient for current scale (125 snapshots)

---

**Ready to implement?** Let me know and I'll help you set it up! 🚀

