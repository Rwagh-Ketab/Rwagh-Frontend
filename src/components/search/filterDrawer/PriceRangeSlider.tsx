'use client'
import React from 'react';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';
import toPersianDigits from '@/toPersionDigit';

export default function PriceRangeSlider() {
  const [value, setValue] = React.useState<number[]>([20000, 60000]);

  const handleChange = (_event: Event, newValue: number | number[]) => {
    setValue(newValue as number[]);
  };

  const formatCurrency = (value: number): string => {
    return `${toPersianDigits(String(value)).toLocaleString()} تومان`;
  };

  return (
    <Box sx={{ width: 300, margin: '50px auto' }}>
      <Slider
        value={value}
        onChange={handleChange}
        valueLabelDisplay="on"
        valueLabelFormat={formatCurrency}
        min={0}
        max={100000}
        step={1000}
      />
      <div className=''>
        محدوده قیمت: {formatCurrency(value[0])} تا {formatCurrency(value[1])}
      </div>
    </Box>
  );
}
