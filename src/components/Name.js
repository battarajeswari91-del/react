import React, { useState } from 'react';
function Name() {

    const [name, setName] = useState(''); // Update value value and re-render


    const handleShowName = (nul) => {
        setName(nul); // component re-render will happen
    };

    return (
        <div>
            <input className='button'
                type="text"
                placeholder="Enter your name"
                onChange={(e) => handleShowName(e.target.value)}
            />
            <h1>{name ? ` ${name}` : ''}</h1>
            <p>UseRef Value : {name}</p>
            <p>UseState Value :{name} </p>
            <p>
                <input className="button" type="password" placeholder="password" />
            </p>
            <input className="button" type="email" placeholder="email" />
        </div>
    );
}

export default Name