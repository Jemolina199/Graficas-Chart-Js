'use client';
import { getAvgByCategoryCode } from '@/app/Servicios/api'
import React, { useState, useEffect } from 'react'
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function page() {
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: 'Promedio por Categoria',
                data: [],
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1,
            }
        ]
    });

    useEffect(() => {
        getAvgByCategoryCode()
            .then((data) => {
                const labels = data.map((item: any) => item.categoryCode);
                const valores = data.map((item: any) => item.valor_promedio);
                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'Promedio por Categoria',
                            data: valores,
                            backgroundColor: 'rgba(153, 102, 255, 0.2)',
                            borderColor: 'rgba(153, 102, 255, 1)',
                            borderWidth: 1,
                        }
                    ]
                });
            });
    }, []);

    return (
        <div>
            <h2>Valor Promedio por Categoria</h2>
            <Line data={chartData} />
        </div>
    )
}