import { useParams } from 'react-router-dom';

const SingleView = ({ data }) => {
  const { id } = useParams();
  const product = data.find((p) => p.id === id);

  if (!product) return <div className="pa3">Product not found</div>;

  const title = product.title || product.description || product.alt_description || 'Untitled product';
  const image = product.image || product.urls?.regular || product.urls?.small || product.urls?.full || product.urls?.raw || '';
  const tags = [...(product.tags || []), ...(product.photo_tags || [])]
    .map((tag) => (typeof tag === 'string' ? tag : tag.title || ''))
    .filter(Boolean);

  return (
    <div className="pa3">
      <h1 className="f3 mb3">{title}</h1>
      {image && <img src={image} alt={title} className="db mb3 w-100" />}
      <p className="mb3">{product.description || product.alt_description || 'No description available.'}</p>
      {tags.length > 0 && <p className="mb3">Tags: {tags.join(', ')}</p>}
    </div>
  );
};

export default SingleView;
