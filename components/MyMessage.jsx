import React from 'react'
import { useEffect } from 'react'



export const MyMessage = ({ message, setMessage }) => {

    useEffect(() => {
        if (message !== "") {
            const timer = setTimeout(() => {
                setMessage("")
            }, 3000)

            return () => clearTimeout(timer)

        }

    }, [message, setMessage])

    return (
        <div>
            {message !== "" && (
                <div className="alert alert-success">
                    {message}
                </div>
            )}
        </div>
    )
}

