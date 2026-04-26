import { Link } from 'react-router-dom';

const Card = ({ id, title, image, description, price, tags, urls, alt_description }) => {
  const cardTitle = title || description || alt_description || 'Untitled product';
  const cardDescription = description || alt_description || 'No description available.';
  const cardImage = image || urls?.regular || urls?.small || urls?.full || urls?.raw || '';
  const tagList = Array.isArray(tags)
    ? tags.map((tag) => (typeof tag === 'string' ? tag : tag.title || '')).filter(Boolean)
    : [];

  return (
    <article className="br2 ba dark-gray b--black-10 mv4 w-100 w-50-m w-25-l mw5 center fl w-50 pa2">
      <Link to={`/product/${id}`} className="no-underline black">
        <img src={cardImage} alt={cardTitle} className="db w-100 br2 br--top" />
        <div className="pa2 ph3-ns pb3-ns">
          <div className="dt w-100 mt1">
            <div className="dtc">
              <h1 className="f5 f4-ns mv0">{cardTitle}</h1>
            </div>
          </div>
          <p className="f6 lh-copy measure mt2 mid-gray">
            {cardDescription}
          </p>
          {tagList.length > 0 && (
            <p className="f7 mt2 gray">Tags: {tagList.join(', ')}</p>
          )}
        </div>
      </Link>
    </article>
  );
};

export default Card;
