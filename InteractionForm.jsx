import { useState } from "react";
import axios from "axios";

function InteractionForm() {

    const [formData, setFormData] = useState({
        hcp: "",
        type: "",
        date: "",
        topics: "",
        sentiment: "",
        outcome: "",
        followup: ""
    })

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function submitForm() {

        const res = await axios.post("http://localhost:8000/log-interaction", formData)

        alert("Interaction Saved")
    }

    return (

        <div className="form-card">

            <h2>Login</h2>

            <input
                name="hcp"
                placeholder="HCP Name"
                onChange={handleChange}
            />
            <div className="display">
            <select name="type" onChange={handleChange}>
                <option>Meeting</option>
                <option>Call</option>
                <option>Email</option>
            </select>

            <input
                type="date"
                name="date"
                onChange={handleChange}
            />
            </div>
            <br /><br />

            <textarea
                name="topics"
                placeholder="Topics Discussed"
                onChange={handleChange}
            />

            <br /><br />

            <select name="sentiment" onChange={handleChange}>
                <option>Positive</option>
                <option>Neutral</option>
                <option>Negative</option>
            </select>

            <br /><br />

            <textarea
                name="outcome"
                placeholder="Outcome"
            />

            <br /><br />

            <textarea
                name="followup"
                placeholder="Follow Up"
            />

            <br /><br />

            <button onClick={submitForm}>
                Save Interaction
            </button>

        </div>

    )

}

export default InteractionForm

