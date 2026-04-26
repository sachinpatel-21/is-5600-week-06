import React, { useState, useEffect } from "react";
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const limit = 10;
  const [offset, setOffset] = useState(0);
  const [filteredData, setFilteredData] = useState(data);
  const [products, setProducts] = useState(data.slice(0, limit));

  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [offset, limit, filteredData]);

  const getProductTags = (product) => {
    const tags = [...(product.tags || []), ...(product.photo_tags || [])];
    return tags
      .map((tag) => (typeof tag === 'string' ? tag : tag.title || ''))
      .filter(Boolean);
  };

  const handlePagination = (newOffset) => {
    const maxOffset = Math.max(0, filteredData.length - limit);
    const nextOffset = Math.max(0, Math.min(newOffset, maxOffset));
    setOffset(nextOffset);
  };

  const filterTags = (searchTerm) => {
    const trimmedSearch = searchTerm.trim().toLowerCase();

    if (!trimmedSearch) {
      setFilteredData(data);
      setOffset(0);
      return;
    }

    const filtered = data.filter((product) => {
      const tags = getProductTags(product);
      return tags.some((tag) => tag.toLowerCase().includes(trimmedSearch));
    });

    setFilteredData(filtered);
    setOffset(0);
  };

  return (
    <div className="cf pa2">
      <Search handleSearch={filterTags} />

      <div className="mt2 mb2">
        {products.length > 0 ? (
          products.map((product) => <Card key={product.id} {...product} />)
        ) : (
          <div className="pa3">No products match your search.</div>
        )}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={() => handlePagination(offset - limit)}
          disabled={offset === 0}
        />
        <Button
          text="Next"
          handleClick={() => handlePagination(offset + limit)}
          disabled={offset + limit >= filteredData.length}
        />
      </div>
    </div>
  );
};

export default CardList;

