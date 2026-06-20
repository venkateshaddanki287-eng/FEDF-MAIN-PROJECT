import React from 'react'
const Contactus = () => {
    const Contacts = [
        { name: "sri charan", Number: "9440720012" },
        { name: "Venkatesh", Number: "70321 11473" }
    ];
    return (
        <div>
            {Contacts.map((list, index) => {
                return (<div key={index}>
                    <h3>{list.name}</h3>
                    <p>{list.Number}</p>
                </div>)
            })}

        </div>
    )
}

export default Contactus