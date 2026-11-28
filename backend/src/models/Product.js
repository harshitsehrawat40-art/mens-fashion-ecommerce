import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    brand: {
      type: String,
      default: 'AUREUS MAINLINE',
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price cannot be negative'],
    },
    discount: {
      type: String,
      default: '',
    },
    fabricTag: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 24,
      min: 0,
    },
    colors: {
      type: [String],
      default: ['Obsidian'],
    },
    colorClasses: {
      type: [String],
      default: ['bg-primary'],
    },
    sizes: {
      type: [String],
      default: ['S', 'M', 'L', 'XL'],
    },
    sizeLabel: {
      type: String,
      default: 'S • M • L • XL',
    },
    stockCount: {
      type: Number,
      default: 20,
      min: 0,
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required'],
    },
    thumbnails: {
      type: [{ src: String, alt: String }],
      default: [],
    },
    description: {
      type: String,
      default:
        'Engineered from heavyweight milled fabrics with an architectural silhouette.',
    },
    productInfoBullets: {
      type: [String],
      default: [],
    },
    returnPolicy: {
      type: String,
      default:
        'Complimentary returns and size exchanges within 30 days of delivery.',
    },
    newest: { type: Number, default: 1 },
    popularity: { type: Number, default: 80 },
    bestseller: { type: Number, default: 80 },
    isNewArrival: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret.slug;
    ret.mongoId = ret._id;
    delete ret.__v;
    return ret;
  },
});

export const Product = mongoose.model('Product', productSchema);
