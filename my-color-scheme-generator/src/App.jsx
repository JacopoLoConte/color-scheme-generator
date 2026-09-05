import { useState, useEffect } from 'react'

export default function App() {
const [url, setUrl] = useState("https://www.thecolorapi.com/scheme?hex=0047AB&mode=monochrome&count=6")
const [colorUrl, setColorUrl] = useState("")
const [mainColor, setMainColor] = useState("#0047AB")
const [isLoading, setIsLoading] = useState(false)
const [mode, setMode] = useState("monochrome")


useEffect(() => {
  setIsLoading(true)
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      setColorUrl(data.colors)
    })
    .finally(() => {
      setIsLoading(false)
    })

}, [url])

const handleGenerateBtn = (e) => {
  e.preventDefault()
  setUrl(`https://www.thecolorapi.com/scheme?hex=${mainColor.slice(1)}&mode=${mode}&count=6`)
}

const handleColorScheme = () => {
  return colorUrl?.map(color => {
    return (
      <div key={color.hex.value} className="color-cell">
        <div className="color-swatch" style={{ backgroundColor: color.hex.value }}></div>
        <p>{color.hex.value}</p>
      </div>
    )
  })
}

  return (
    <div className="app">
      <h1>Color Scheme Generator</h1>
      <form>
        <input type="color" defaultValue="#0047AB" onChange={(e) => setMainColor(e.target.value)}></input>
        <select onChange={(e) => setMode(e.target.value)}>
          <option selected value="monochrome">Monochrome</option>
          <option value="monochrome-dark">Monochrome-Dark</option>
          <option value="monochrome-light">Monochrome-Light</option>
          <option value="analogic">Analogic</option>
          <option value="complement">Complement</option>
          <option value="analogic-complement">Analogic-Complement</option>
          <option value="triad">Triad</option>
          <option value="quad">Quad</option>
        </select>
        <button type="submit" onClick={handleGenerateBtn} disabled={isLoading}>
          Generate
        </button>
      </form>
      <div className="color-scheme">
        {isLoading ? <p className="loading">Loading...</p> : colorUrl && handleColorScheme()}
      </div>
    </div>
  )
}