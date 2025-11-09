import './App.css'
import Data from './Data'

function App() {
  const user = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "Bret",
      phone: "1-770-736-8031 x56442",
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "Antonette",
      phone: "010-692-6593 x09125",
    },
  ]
  return (
    <>
    {user.map((item) => {
      return <Data key={item.id} item={item}/>
    })}
      
    </>
  )
}

export default App
