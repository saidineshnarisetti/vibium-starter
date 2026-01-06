const fs = require('fs')
const { browserSync } = require('vibium')

// Create Screenshots folder if it doesn't exist
if (!fs.existsSync('Screenshots')) {
  fs.mkdirSync('Screenshots')
}

// Launch a browser
const vibe = browserSync.launch()

// Go to a website
vibe.go('https://the-internet.herokuapp.com/dropdown')
console.log('Opened website')

// Take a screenshot
const date = new Date()
const dateString = `${date.getFullYear()}_${(date.getMonth()+1).toString()
  .padStart(2, '0')}_${date.getDate()
  .toString()
  .padStart(2, '0')}_${date.getHours()
  .toString()
  .padStart(2, '0')}_${date.getMinutes()
  .toString()
  .padStart(2, '0')}_${date.getSeconds()
  .toString()
  .padStart(2, '0')}`

const png = vibe.screenshot()
fs.writeFileSync(`../Screenshots/screenshot_${dateString}.png`, png)
console.log('Saved screenshot')

// Find and click the link
const link = vibe.find('a')
console.log('Found link:', link.text())
link.click()
console.log('Clicked!')

// Close the browser
vibe.quit()
console.log('Done!')
