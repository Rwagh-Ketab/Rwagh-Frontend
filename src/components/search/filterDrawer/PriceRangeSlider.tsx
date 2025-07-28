'use client'
import React, { Dispatch, SetStateAction } from 'react';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';
import toPersianDigits from '@/toPersionDigit';

export default function PriceRangeSlider({ value, setValue }: { value: number[], setValue: Dispatch<SetStateAction<number[]>> }) {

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
