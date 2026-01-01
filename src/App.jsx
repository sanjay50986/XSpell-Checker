import React, { useState } from 'react'

const App = () => {
  
  const [inputText, setInputText] = useState("")
  const [suggestedText, setSuggestedText] = useState("")

  const customDictionary = {
    teh: "the",
    wrok: "work",
    fot: "for",
    exampl: "example"
  };


  const handleInputChange = (e) => {
    setInputText(e.target.value); 
    const words = e.target.value.split(" "); 
    const correctedWords = words.map(word => {
      const correctedWord = customDictionary[word.toLowerCase()];
      if (correctedWord) {
        setSuggestedText(correctedWord);
        return correctedWord;
      }
      return word;
    });
    setInputText(correctedWords.join(" "));
  };

  return (
    <div>
        <h1>Spell Check and Auto-Correction</h1>
        <textarea
          value={inputText}
          onChange={handleInputChange}
          placeholder="Enter text..."
          rows={5}
          cols={40}
        />
        {suggestedText && (
          <p>
            Did you mean: <strong>{suggestedText}</strong>?
          </p>
        )}
      </div>
  )
}

export default App