import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/category.css"
import {House, Brain, HandHeart, Book, Apple, Briefcase, Coins, Shield} from 'lucide-react';

function CategoryCard() {
    const navigate = useNavigate();

    function goTo(category) {
        navigate(`/explore?category=${encodeURIComponent(category)}`);
    }

    return (
        <div className="cateDiv">
            <h2>Look through our different categories</h2>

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

            <div
                id="Education"
                className="cateCard"
                onClick={() => goTo("Education")}
            >
                <Book /> Education
            </div>

            <div
                id="Food"
                className="cateCard"
                onClick={() => goTo("Food")}
            >
                <Apple /> Food
            </div>

            <div
                id="Employment"
                className="cateCard"
                onClick={() => goTo("Employment")}
            >
                <Briefcase /> Employment
            </div>

            <div
                id="financial aid"
                className="cateCard"
                onClick={() => goTo("Financialassistance")}
            >
                <Coins /> Financial Aid
            </div>

            <div
                id="safety"
                className="cateCard"
                onClick={() => goTo("Safety")}
            >
                <Shield /> Safety
            </div>
        </div>
    );
}


export default CategoryCard;