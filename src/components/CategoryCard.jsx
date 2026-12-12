import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/category.css"
import {House, Brain, HandHeart, Cross} from 'lucide-react';

function CategoryCard() {
    const navigate = useNavigate();
    const [showContact, setShowContact] = useState(false);

    function goTo() {
        navigate("/explore"); 
    };

    return (
        <div className="cateDiv">
            <div id="Shelter" className="cateCard" onClick={goTo}><House/> Shelter</div>
            <div id="MentalHealth" className="cateCard" onClick={goTo}><Brain/> Mental Health</div>
            <div id="HealthCare" className="cateCard" onClick={goTo}><HandHeart/> Health Care</div>
        </div>
    )
}

export default CategoryCard;