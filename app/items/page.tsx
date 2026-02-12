'use client'  

import { useState } from 'react'
import item from '../../data/item'
import category from '../../data/category'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card as CardUI, CardContent } from '@/components/ui/card'
import '../globals.css'

interface ItemProps {
  item: {
    itemId: string;
    itemImg: string;
    itemNm: string;
    owner: string;
    liker: any[];
    buyHoper: any[];
    itemDesc: string;
  };
  i: number;
  onClick?: (item: any) => void;
}

export default function Items() {
  const [items, setItems] = useState<any[]>(item);
  const [cates, setCates] = useState<any[]>(category);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('NEW');
  const [loading, setLoading] = useState<boolean>(false);
  const [isItemTradeModalOpen, setIsItemTradeModalOpen] = useState<boolean>(false);
  const [targetItem, setTargetItem] = useState<any>(null);

  const openItemTradeModalToggle = (isOpen?: boolean, item?: any) => {
    isOpen ? setIsItemTradeModalOpen(true) : setIsItemTradeModalOpen(false);
    if(item) setTargetItem(item);
  };

  

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSort = (sortType: string) => {
    setSortBy(sortType);
  };

  const handleCategoryChange = (selectedOption: any) => {
  };

  return (
    <div className="item-container">
      <div className="filter-box">
        <span>CATEGORY</span>

        <Select value={cates[0]} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {cates.map((cate) => (
                <SelectItem key={cate.value} value={cate.value}>{cate.label}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        
        <div style={{ position: 'relative', flex: 1 }}>
          <input 
            type="text"
            placeholder="아이템명 / 소유자명으로 검색"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <button 
          className={sortBy === 'NEW' ? 'active' : ''}
          onClick={() => handleSort('NEW')}
        >
          NEW▽
        </button>
        <button 
          className={sortBy === 'NAME' ? 'active' : ''}
          onClick={() => handleSort('NAME')}
        >
          NAME▽
        </button>
        <button 
          className={sortBy === 'POPULAR' ? 'active' : ''}
          onClick={() => handleSort('POPULAR')}
        >
          POPULAR▽
        </button>
      </div>

      <div className="item-list">
        <div className="row">
          {loading ? (
            Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="item-card loading">
                <div style={{ width: '100%', height: '230px' }}></div>
                <div className="card-title">
                  <span></span>
                </div>
                <div className="card-row2">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="card-row3">
                  <span></span>
                </div>
              </div>
            ))
          ) : items.length > 0 ? (
            items.map((x, i) => (
              <Card item={x} key={x.itemId || i} i={i + 1} onClick={() => openItemTradeModalToggle(true, x)}/>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <div className="empty-title">아이템이 없습니다</div>
              <div className="empty-description">
                다른 카테고리를 선택하거나 검색어를 변경해보세요.
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* <TradeItemModal isOpen={(isItemTradeModalOpen)} onClose={() => setIsItemTradeModalOpen(false)} tradeItem={targetItem} /> */}
    </div>
  );
}

function Card({ item, i, onClick }: ItemProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/assets/images/placeholder.jpg'; 
  };

  const getDisplayTitle = (title: string, maxLength: number = 14) => {
    return title.length > maxLength ? title.substring(0, maxLength) + '...' : title;
  };

  const getDisplayDescription = (desc: string, maxLength: number = 19) => {
    return desc.length > maxLength ? desc.substring(0, maxLength) + ' ..' : desc;
  };

  return (
    <CardUI>
      <CardContent>
        <div 
          className="item-card" 
          role="button"
          tabIndex={0}
          onClick={onClick}
        >
          <img 
            src={`/assets/images/${item.itemImg}`} 
            alt={item.itemNm}
            onError={handleImageError}
            loading="lazy"
          />
          
          <div className="card-title">
            <span title={item.itemNm}>
              {getDisplayTitle(item.itemNm)}
            </span>
          </div>
          
          <div className="card-row2">
            <span title={item.owner}>{item.owner}</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span>🤍{item.liker?.length || 0}</span>
              <span>❤ {item.buyHoper?.length || 0}</span>
            </div>
          </div>
          
          <div className="card-row3">
            <span title={item.itemDesc}>
              {getDisplayDescription(item.itemDesc)}
            </span>
          </div>
        </div>
        
      </CardContent>
    </CardUI>
  );
}