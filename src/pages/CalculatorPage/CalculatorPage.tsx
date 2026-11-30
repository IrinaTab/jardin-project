// src/pages/CalculatorPage/CalculatorPage.tsx

import React from 'react';
import './CalculatorPage.css';
import { CustomOrder } from '../../components/sections/CustomOrder';
import { Seo } from '../../components/seo/Seo';

export interface CalculatorPageProps {
    onNavigate?: (page: any) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = () => {
    return (
        <>
            <Seo pageKey="calculator" />
            <div className="calculator-page fade-in">
                <CustomOrder />
            </div>
        </>
    );
};