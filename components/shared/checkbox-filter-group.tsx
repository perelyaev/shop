'use client'

import React, { ChangeEvent, useState } from 'react';
import { cn } from '@/lib/utils';
import { FilterCheckbox, IFilterCheckboxProps } from './filter-checkbox';
import { Input } from '../ui/input'

type TItem = IFilterCheckboxProps

interface IProps {
  title: string
  items: TItem[]
  defaultItems?: TItem[]
  limit?: number
  searchInputPlaceholder?: string
  onChange?: (value: string[]) => void
  defaultValue?: string[]
  className?: string
}

export const CheckboxFilterGroup: React.FC<IProps> = (
  { 
    title,
    items,
    defaultItems,
    limit = 5,
    searchInputPlaceholder = 'Поиск...',
    className,
    onChange,
    defaultValue
  }
) => {
  const [showAll, setShowAll] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const onChangeSearchInput = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }
  
  const list = showAll ? items.filter((item) => item.text.toLowerCase().includes(searchValue.toLocaleLowerCase())) : (defaultItems || items).slice(0, limit)

  return (
    <div className={cn('', className)}>
      <p className='font-bold mb-3'>{title}</p>

      <div className='mb-5'>
        <Input
          value={searchValue}
          onChange={onChangeSearchInput} 
          placeholder={searchInputPlaceholder} 
          className='bg-gray-50 border-none' />
      </div>

      <div className='flex flex-col gap-4 max-h-96 pr-2 overflow-auto scrollbar'>
        {list.map((item, index) => (
          <FilterCheckbox 
            key={String(item.value)}
            text={item.text}
            value={item.value}
            endAdorment={item.endAdorment}
            checked={false}
            onCheckedChange={(ids) => console.log(ids)}
          />
        ))}
      </div>
      {items.length > limit && (
        <div className={showAll ? 'border-t-neutral-100 mt-4' : ''}>
          <button onClick={() => setShowAll(!showAll)} className='text-primary mt-3'>
            {showAll ? 'Скрыть' : '+ Показать все'}
          </button>
        </div>
      )}
    </div>
  );
};