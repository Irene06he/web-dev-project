import '../styles/MainPage.css'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import API_URL from '../api';

export default function AddLocationCard({ openCard, setOpenCard }) {


    const handleCancel = () => {
        setOpenCard(false)
    }

    const [formData, setFormData] = useState({
        storeName: "",
        storeAddress: "",
        womenBathroom: "",
        menBathroom: "",
        accessible: "",
        consumerOnly: "",
        code: "",
        recentCode: "",
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        console.log('FIRST HANDLE CHANGE')
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Form Data:", formData);
        const locationData = new FormData(e.target)
        const payload = Object.fromEntries(locationData.entries())
        try {
            const response = await fetch(`${API_URL}/api/restrooms/upload`, {
                method: "POST",
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            })
            if (!response.ok) {
                throw new Error('HTTP error, status:', response.status)
            }
        } catch (error) {
            console.log("Submission failed:", error)
        }

        alert("Form submitted successfully!")


    }

    return (
        //share the similar layout with filter
        <div class="filter-container">
            <div class="main-container">
                <h2>Add Bathroom Location Form</h2>
                <p>Find a new bathroom? Fill the form out, let more people knew it.</p>


                <form onSubmit={handleSubmit}>
                    <label>Store Name</label>
                    <input
                        type="text"
                        id="storeName"
                        name="storeName"
                        value={formData.storeName}
                        onChange={handleChange}
                        placeholder="Enter store name"
                        required
                    />

                    <label>Store Address</label>
                    <input
                        type="text"
                        id="storeAddress"
                        name="storeAddress"
                        value={formData.storeAddress}
                        onChange={handleChange}
                        placeholder="Enter store address"
                        required
                    />

                    <div class="add-bathroom-opts">
                        <label>Women's</label>

                        <label>
                            <input
                                type="radio"
                                id="women-yes"
                                name="womenBathroom"
                                value="yes"
                                checked={formData.womenBathroom === "yes"}
                                onChange={handleChange}
                            />
                            YES
                        </label>

                        <label>
                            <input
                                type="radio"
                                id="women-no"
                                name="womenBathroom"
                                value="no"
                                checked={formData.womenBathroom === "no"}
                                onChange={handleChange}
                            />
                            NO
                        </label>
                    </div>


                    <div class="add-bathroom-opts">
                        <label>Men's</label>
                        <label>
                            <input
                                type="radio"
                                id="men-yes"
                                name="menBathroom"
                                value="yes"
                                checked={formData.menBathroom === "yes"}
                                onChange={handleChange}
                            />
                            YES
                        </label>
                        <label>
                            <input
                                type="radio"
                                id="men-no"
                                name="menBathroom"
                                value="no"
                                checked={formData.menBathroom === "no"}
                                onChange={handleChange}
                            />
                            NO
                        </label>
                    </div>

                    <div class="add-bathroom-opts">
                        <label>Accessible</label>
                        <label>
                            <input
                                type="radio"
                                id="accessible-yes"
                                name="accessible"
                                value="yes"
                                checked={formData.accessible === "yes"}
                                onChange={handleChange}
                            />
                            YES
                        </label>
                        <label>
                            <input
                                type="radio"
                                id="accessible-no"
                                name="accessible"
                                value="no"
                                checked={formData.accessible === "no"}
                                onChange={handleChange}
                            />
                            NO
                        </label>
                    </div>

                    <div class="add-bathroom-opts">
                        <label>Consumer Only </label>
                        <label>
                            <input
                                type="radio"
                                id="consumerOnly-yes"
                                name="consumerOnly"
                                value="yes"
                                checked={formData.consumerOnly === "yes"}
                                onChange={handleChange}
                            />
                            YES
                        </label>
                        <label>
                            <input
                                type="radio"
                                id="consumerOnly-no"
                                name="consumerOnly"
                                value="no"
                                checked={formData.consumerOnly === "no"}
                                onChange={handleChange}
                            />
                            NO
                        </label>
                    </div>

                    <div class="add-bathroom-opts">
                        <label>Code Needed</label>
                        <label>
                            <input
                                type="radio"
                                id="code-yes"
                                name="code"
                                value="yes"
                                checked={formData.code === "yes"}
                                onChange={handleChange}
                            />
                            YES
                        </label>
                        <label>
                            <input
                                type="radio"
                                id="code-no"
                                name="code"
                                value="no"
                                checked={formData.code === "no"}
                                onChange={handleChange}
                            />
                            NO
                        </label>
                    </div>

                    {
                        formData.code === "yes" && (
                            <div>
                                <label>Recent Code:</label>
                                <span class="optional">(Optional) </span>
                                <input
                                    type="text"
                                    id="recent-code"
                                    name="recentCode"
                                    value={formData.recentCode}
                                    onChange={handleChange}
                                    placeholder="Enter recent code"
                                />
                            </div>
                        )
                    }

                    <Stack class="btn-stack" direction="row" spacing={2}>
                        <Button onClick={handleCancel} variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '10px' }}>Cancel</Button>
                        <Button type="submit" variant="contained" sx={{ backgroundColor: '#6750A4', borderRadius: 4, fontSize: '10px' }}>Submit</Button>
                    </Stack>
                </form>

            </div>
        </div>
    )
}