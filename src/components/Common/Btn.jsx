import React from 'react'
import { Link } from 'react-router-dom'

const Btn = ({ link, text, name, onClick }) => {
    return (
        <Link to={link}
            className={`btn ${name}`}
            onClick={onClick}
        >{text}</Link>
    )
}

export default Btn
