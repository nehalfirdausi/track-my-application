//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// Clear data and show fresh find-your-application form
router.get('/find-your-application', (req, res) => {
  // Clear form data for a fresh start
  req.session.data.applicationReferenceNumber = ''
  req.session.data.lastName = ''
  req.session.data['dob-day'] = ''
  req.session.data['dob-month'] = ''
  req.session.data['dob-year'] = ''
  
  res.render('find-your-application')
})

// Handle form submission with validation
router.post('/fullname', (req, res) => {
  const errors = {}
  const errorList = []
  
  // Validate application reference number
  if (!req.body.applicationReferenceNumber || req.body.applicationReferenceNumber.trim() === '') {
    errors.applicationReferenceNumber = {
      text: "Enter your application reference number"
    }
    errorList.push({
      text: "Enter your application reference number",
      href: "#application-reference-number"
    })
  }
  
  // Validate last name
  if (!req.body.lastName || req.body.lastName.trim() === '') {
    errors.lastName = {
      text: "Enter your last name"
    }
    errorList.push({
      text: "Enter your last name",
      href: "#lastName"
    })
  }
  
  // Validate date of birth
  if (!req.body['dob-day'] || !req.body['dob-month'] || !req.body['dob-year']) {
    errors.dob = {
      text: "Enter your date of birth"
    }
    errorList.push({
      text: "Enter your date of birth",
      href: "#dob"
    })
  }
  
  // If there are errors, re-render the form with errors
  if (Object.keys(errors).length > 0) {
    return res.render('find-your-application', { 
      errors: errors,
      errorList: errorList
    })
  }
  
  // If validation passes, redirect
  res.redirect('/your-application-status')
})
