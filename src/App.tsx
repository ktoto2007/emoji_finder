import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import { getEmojis } from './api/emojiApi'

export interface IEmoji {
  emoji: string
  title: string
  keywords: string
}

function App() {
  const [emojis, setEmojis] = useState<IEmoji[] | null>(null)
  const [input, setInput] = useState('')

  useEffect(() => {
    fetchData()
  }, [input])

  async function fetchData() {
    setEmojis(await getEmojis(input))
  }

  return (
    <>
      <header>
        <h1>Emoji Finder</h1>
        <p>Find emoji by keywords</p>
        <input 
          type="text" 
          placeholder='Enter here...'
          value={input}
          onInput={(e) => setInput(e.currentTarget.value)}
        />
      </header>
      <main>
        {emojis?.map((emoji) => <Card {...emoji}/>)}
      </main>
    </>
  )
}

export default App
