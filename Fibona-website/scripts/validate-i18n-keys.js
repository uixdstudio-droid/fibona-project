#!/usr/bin/env node

/**
 * i18n Key Parity Validation Script
 * 
 * Validates that all translation keys exist in both locales (en and fa)
 * and that no deprecated API usage exists in the codebase.
 * 
 * Usage: node scripts/validate-i18n-keys.js
 */

import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import { glob } from 'glob'

const BASE_LOCALE = 'en'
const TARGET_LOCALE = 'fa'
const PROJECT_ROOT = process.cwd()

/**
 * Recursively flattens a nested object into dot-notation keys
 */
function flattenKeys(obj, prefix = '') {
  const keys = []
  
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key
    
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...flattenKeys(value, fullKey))
    } else {
      keys.push(fullKey)
    }
  }
  
  return keys
}

/**
 * Loads and flattens locale keys from JSON files
 */
function loadLocaleKeys(locale) {
  const localeIndex = join(PROJECT_ROOT, 'src', 'locales', locale, 'index.ts')
  
  if (!existsSync(localeIndex)) {
    throw new Error(`Locale index not found: ${localeIndex}`)
  }
  
  // Read index.ts to get list of JSON files
  const indexContent = readFileSync(localeIndex, 'utf-8')
  const jsonFiles = indexContent.match(/import \w+ from '\.\/(\w+)\.json'/g)
    ?.map(line => line.match(/from '\.\/(\w+)\.json'/)[1]) || []
  
  const allKeys = []
  
  for (const fileName of jsonFiles) {
    const jsonPath = join(PROJECT_ROOT, 'src', 'locales', locale, `${fileName}.json`)
    
    if (!existsSync(jsonPath)) {
      console.warn(`⚠️  JSON file not found: ${jsonPath}`)
      continue
    }
    
    try {
      const content = JSON.parse(readFileSync(jsonPath, 'utf-8'))
      const flatKeys = flattenKeys(content, fileName)
      allKeys.push(...flatKeys)
    } catch (error) {
      console.error(`❌ Error parsing ${jsonPath}:`, error.message)
    }
  }
  
  return allKeys
}

/**
 * Checks for deprecated API usage in source files
 */
async function checkDeprecatedApiUsage() {
  const sourceFiles = await glob('src/**/*.{vue,ts,js}', { cwd: PROJECT_ROOT })
  const issues = []
  
  for (const file of sourceFiles) {
    const filePath = join(PROJECT_ROOT, file)
    const content = readFileSync(filePath, 'utf-8')
    
    // Check for returnObjects usage
    const returnObjectsMatches = content.match(/t\(.*returnObjects\s*:\s*true/g)
    if (returnObjectsMatches) {
      issues.push({
        file,
        type: 'deprecated-api',
        message: `Found ${returnObjectsMatches.length} usage(s) of t(..., { returnObjects: true }). Use tm() instead.`,
        matches: returnObjectsMatches
      })
    }
    
    // Check for empty array parameter in t() calls
    const emptyArrayMatches = content.match(/t\([^,]+,\s*\[\]/g)
    if (emptyArrayMatches) {
      issues.push({
        file,
        type: 'deprecated-api',
        message: `Found ${emptyArrayMatches.length} usage(s) of t(key, []). Remove empty array parameter.`,
        matches: emptyArrayMatches
      })
    }
  }
  
  return issues
}

/**
 * Main validation function
 */
async function validateI18nKeys() {
  console.log('🔍 Validating i18n key parity...\n')
  
  try {
    // Load keys from both locales
    console.log(`📚 Loading ${BASE_LOCALE} locale keys...`)
    const baseKeys = loadLocaleKeys(BASE_LOCALE)
    console.log(`   Found ${baseKeys.length} keys`)
    
    console.log(`📚 Loading ${TARGET_LOCALE} locale keys...`)
    const targetKeys = loadLocaleKeys(TARGET_LOCALE)
    console.log(`   Found ${targetKeys.length} keys\n`)
    
    // Compare keys
    const baseKeySet = new Set(baseKeys)
    const targetKeySet = new Set(targetKeys)
    
    const missingInTarget = baseKeys.filter(key => !targetKeySet.has(key))
    const extraInTarget = targetKeys.filter(key => !baseKeySet.has(key))
    
    let hasErrors = false
    
    // Report missing keys in target locale
    if (missingInTarget.length > 0) {
      hasErrors = true
      console.log(`❌ Missing in ${TARGET_LOCALE} locale (${missingInTarget.length} keys):`)
      missingInTarget.forEach(key => console.log(`   - ${key}`))
      console.log()
    }
    
    // Report extra keys in target locale
    if (extraInTarget.length > 0) {
      console.log(`⚠️  Extra keys in ${TARGET_LOCALE} locale (${extraInTarget.length} keys):`)
      extraInTarget.forEach(key => console.log(`   - ${key}`))
      console.log()
    }
    
    // Check for deprecated API usage
    console.log('🔧 Checking for deprecated API usage...')
    const apiIssues = await checkDeprecatedApiUsage()
    
    if (apiIssues.length > 0) {
      hasErrors = true
      console.log(`❌ Found ${apiIssues.length} API usage issue(s):`)
      apiIssues.forEach(issue => {
        console.log(`   ${issue.file}: ${issue.message}`)
        if (issue.matches) {
          issue.matches.forEach(match => console.log(`     → ${match}`))
        }
      })
      console.log()
    }
    
    // Summary
    if (hasErrors) {
      console.log('❌ Validation failed! Please fix the issues above.')
      process.exit(1)
    } else {
      console.log('✅ All i18n keys are in sync!')
      console.log('✅ No deprecated API usage found!')
      console.log('\n🎉 i18n validation passed!')
    }
    
  } catch (error) {
    console.error('❌ Validation error:', error.message)
    process.exit(1)
  }
}

// Run validation
validateI18nKeys()
