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
    return `${toPersianDigits(String(value).toLocaleString())} تومان`;
  };

  return (
    <Box sx={{ width: 'full', padding: '50px 50px' }}>
      <Slider
        value={value}
        onChange={handleChange}
        valueLabelDisplay="on"
        valueLabelFormat={formatCurrency}
        min={0}
        max={10000000}
        step={100000}
      />
      <div className=''>
        محدوده قیمت: {toPersianDigits(value[0].toLocaleString())} تا {toPersianDigits(value[1].toLocaleString())}
      </div>
    </Box>
  );
}
