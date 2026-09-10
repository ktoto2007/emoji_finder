import type { IEmoji } from "../App"

export default function Card(emoji: IEmoji ) {
    return (
        <>
            <div className="card">
                <p className="emoji">{emoji.emoji}</p>
                <p className="title">{emoji.title}</p>
                <p className="keywords">{emoji.keywords}</p>
            </div>
        </>
    )
}