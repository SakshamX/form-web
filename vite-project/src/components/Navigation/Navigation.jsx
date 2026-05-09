import style from "./Navigation.module.css"

const Navigation = () => {

  console.log(style)

  return (
    <nav className={`${style.navigation}`}>
        <div className="logo" >
            <img src="/images/Frame.png" alt="do some coding logo" />
        </div>

        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contacts</li>
        </ul>
    </nav>
  )
}

export default Navigation
