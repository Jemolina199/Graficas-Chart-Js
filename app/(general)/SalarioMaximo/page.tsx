'use client';
import { getMaxByPlannerCode } from '@/app/Servicios/api'
import React, { useState, useEffect } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function page() {
    const [chartData, setChartData] = useState({
        labels: [] as string[],
        datasets: [
            {
                label: 'Valor Maximo por Planner',
                data: [] as number[],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                ],
                borderWidth: 1,
            }
        ]
    });

    useEffect(() => {
        getMaxByPlannerCode()
            .then((data) => {
                const labels = data.map((item: any) => item.plannerCode);
                const valores = data.map((item: any) => item.valor_maximo);
                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'Valor Maximo por Planner',
                            data: valores,
                            backgroundColor: [
                                'rgba(255, 99, 132, 0.2)',
                                'rgba(54, 162, 235, 0.2)',
                                'rgba(255, 206, 86, 0.2)',
                                'rgba(75, 192, 192, 0.2)',
                            ],
                            borderColor: [
                                'rgba(255, 99, 132, 1)',
                                'rgba(54, 162, 235, 1)',
                                'rgba(255, 206, 86, 1)',
                                'rgba(75, 192, 192, 1)',
                            ],
                            borderWidth: 1,
                        }
                    ]
                });
            });
    }, []);

    return (
        <div>
            <h2>Valor Maximo por PlannerCode</h2>
            <Pie data={chartData} />
        </div>
    )
}