import { useState } from 'react'
import './App.css'

function App() {
  // здесь у нас волшебная шняга реакта где
  // первое значение это стейт
  // а второе значение это функция которой мы можем этот стейт задавать
  // вот в этих скобочках ("") выставляется изначально значение
  const [age, setAge] = useState("");
  const [name, setName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [message, setmessage] = useState("");

  // хэнделр для установки возраста
  const onSetAge = (e) => {
    setAge(e.target.value);
  }

   // хэнделр для установки имени
  const onSetName = (e) => {
    setName(e.target.value);
  }

   // хэнделр для установки фамилии
  const onSetLastName = (e) => {
    setLastName(e.target.value);
  }
  
    // здесь мы все наши стейты сбрасываем в изначальное значение
  const onReset = () => {
    setAge("");
    setName("");
    setLastName("");
    setmessage("");
  }

    // то что происходит после сабмита формы
  const handleSubmit = (e) => {
    // not to reload the page after submit
    e.preventDefault();

    if (Number(age) >= 80) {
      setmessage("может подумаете о здоровье");
    } else if (Number(age) >= 21) {
      setmessage("Вот ваше пиво");
    } else {
      setmessage("Вам ещё рановато");
    }

  }

  // && - операнд обозначающий и
  // || - операнд обозначающий или
  // ! - операнд обозначающий отрицание

  // Внутри return мы пищем html тэги
   // Чтобы вывести какую-то переменную в секции return 
   // типо age кторую мы объявляли наверху надо ее обернуть в {}
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={onSetName} placeholder='Ваше имя'/>
        <input type="text" value={lastName} onChange={onSetLastName} placeholder='Ваша фамилия'/>
        <input type="number" value={age} onChange={onSetAge} placeholder='Ваш возраст'/>
        <div className='buttons'>
        <button type="submit" disabled={!(age && name && lastName)}>submit</button>
        <button onClick={onReset} type="button">Reset</button> 
        </div>
        {message && name && (
          <p>{name} {lastName}, {message}</p>
        )}
      </form>
    </div>
  )
}

export default App
