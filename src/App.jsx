import { useState } from 'react';

import './App.css';

function App() {
    const initialState = [
        { id: 1, order: 3, text: 'КАРТОЧКА 3' },
        { id: 2, order: 1, text: 'КАРТОЧКА 1' },
        { id: 3, order: 2, text: 'КАРТОЧКА 2' },
        { id: 4, order: 4, text: 'КАРТОЧКА 4' },
    ];
    const [cards, setCards] = useState(initialState);
    const [current, setCarrent] = useState(null);
    function dragHandlerStart(e, card) {
        console.log('drag', card);
        setCarrent(card);
    }
    function dragHandlerDrop(e, card) {
        e.preventDefault();
        console.log(`drop`, card.id);
        setCards(
            cards.map((c) => {
                if (c.id === card.id) {
                    return { ...c, order: current.order };
                }
                if (c.id === current.id) {
                    return { ...c, order: card.order };
                }
                return c;
            })
        );
        e.target.style.backgroundColor = 'white';
    }

    function dragHandlerOver(e, card) {
        e.preventDefault();
        e.target.style.backgroundColor = 'lightgray';
        console.log(`drag`, card);
    }
    function dragHandlerEnd(e) {
        e.target.style.backgroundColor = 'white';
    }
    function sortCards(a, b) {
        if (a.order > b.order) {
            return 1;
        } else {
            return -1;
        }
    }
    return (
        <div className="app">
            {cards.sort(sortCards).map((card) => (
                <div
                    className="card"
                    key={card.id}
                    draggable={true}
                    onDragStart={(e) => dragHandlerStart(e, card)}
                    onDrop={(e) => dragHandlerDrop(e, card)}
                    onDragLeave={(e) => dragHandlerEnd(e, card)}
                    onDragOver={(e) => dragHandlerOver(e, card)}
                    onDragEnd={(e) => dragHandlerEnd(e, card)}
                >
                    {card.text}
                </div>
            ))}
        </div>
    );
}

export default App;
