import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/category.css"
import {House, Brain, HandHeart, Cross} from 'lucide-react';

function CategoryCard() {
    const navigate = useNavigate();

    function goTo(category) {
        navigate(`/explore?category=${encodeURIComponent(category)}`);
    }

    return (
        <div className="cateDiv">

            <div
                id="Shelter"
                className="cateCard"
                onClick={() => goTo("Shelter")}
            >
                <House /> Shelter
            </div>

            <div
                id="MentalHealth"
                className="cateCard"
                onClick={() => goTo("MentalHealth")}
            >
                <Brain /> Mental Health
            </div>

            <div
                id="HealthCare"
                className="cateCard"
                onClick={() => goTo("Healthcare")}
            >
                <HandHeart /> Health Care
            </div>

        </div>
    );
}


export default CategoryCard;