import React from 'react';
import { cn } from '@/lib/utils';
import { Title } from './title'
import { FilterCheckbox } from './filter-checkbox'

interface IProps {
    className?: string;
}

export const Filters: React.FC<IProps> = ({ className }) => {
  return (
    <div className={cn('', className)}>
      <Title text='Фильтрация' size='sm' className='mb-5 font-bold' />
      <div className='flex flex-col gap-4'>
        <FilterCheckbox text='Можно собирать' value='1' />
        <FilterCheckbox text='Новинки' value='2' />
      </div>
    </div>
  );
};