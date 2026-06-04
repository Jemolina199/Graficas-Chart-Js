'use client';
import { getSumByProductType } from '@/app/Servicios/api'
import React, { useState, useEffect } from 'react'
import { Bar } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function page() {
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: 'Valor Total por Tipo de Producto',
                data: [],
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    });

    useEffect(() => {
        getSumByProductType()
            .then((data) => {
                const labels = data.data.map((item: any) => item.productType);
                const valores = data.data.map((item: any) => item.valor_total);
                setChartData({
                    labels: labels,
                    datasets: [
                        {
                            label: 'Valor Total por Tipo de Producto',
                            data: valores,
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            borderColor: 'rgba(75, 192, 192, 1)',
                            borderWidth: 1,
                        }
                    ]
                });
            });
    }, []);

    return (
        <div>
            <h2>Valor Total por Tipo de Producto</h2>
            <Bar data={chartData} />
        </div>
    )
}