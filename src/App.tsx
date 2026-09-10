import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'

export interface IEmoji {
  emoji: string
  title: string
  keywords: string
}

function App() {
  const [emojis, setEmojis] = useState<IEmoji[] | null>(null)

  useEffect(() => {
    setEmojis([
      {
        emoji: '😀',
        title: 'Улыбающееся лицо',
        keywords: 'smile, smiling, cheerful'
      },
      {
        emoji: '😂',
        title: 'Лицо с смехом',
        keywords: 'laugh, laughing, humor'
      },
      {
        emoji: '😎',
        title: 'Облегчённое лицо',
        keywords: 'relaxed, casual, comfort'
      },
      {
        emoji: '❤️',
        title: 'Сердце',
        keywords: 'heart, love, affection'
      },
      {
        emoji: '🌍️',
        title: 'Планета Земля',
        keywords: 'earth, planet, globe'
      },
      {
        emoji: '🐶',
        title: 'Собака',
        keywords: 'dog, canine, pet'
      },
      {
        emoji: '💩',
        title: 'Пустой желудок',
        keywords: 'hunger, empty, stomach'
      },
      {
        emoji: '✈️',
        title: 'Самолёт',
        keywords: 'flight, airplane, aviation'
      },
      {
        emoji: '💯',
        title: 'Сотня',
        keywords: 'hundred, century, group'
      },
      {
        emoji: '❤️‍🩹',
        title: 'Раскрашенное сердце',
        keywords: 'heart, decoration, valentine'
      }
    ])
  }, [])

  return (
    <>
      <header>
        <h1>Emoji Finder</h1>
        <p>Find emoji by keywords</p>
        <input type="text" placeholder='Enter here...' />
      </header>
      <main>
        {emojis?.map((emoji) => <Card {...emoji}/>)}
      </main>
    </>
  )
}

export default App
