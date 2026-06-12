export type DemoReview = {
  id: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
};

export type ProductReviewSummary = {
  rating: number;
  reviewCount: number;
  reviews: DemoReview[];
};

export const demoProductReviews: Record<string, ProductReviewSummary> = {
  "prod-flower-001": {
    rating: 4.9,
    reviewCount: 128,
    reviews: [
      {
        id: "review-flower-001-a",
        name: "Verified Customer",
        rating: 5,
        title: "Premium quality and fast delivery",
        body: "The product looked exactly like the catalogue image and the delivery handover was smooth.",
        date: "2026-06-04",
        verified: true,
      },
      {
        id: "review-flower-001-b",
        name: "Johannesburg Buyer",
        rating: 5,
        title: "Clean store experience",
        body: "Easy checkout, clear product information and the tap-on-delivery payment worked well.",
        date: "2026-06-03",
        verified: true,
      },
    ],
  },
  "prod-flower-002": {
    rating: 4.7,
    reviewCount: 84,
    reviews: [
      {
        id: "review-flower-002-a",
        name: "Greenhouse Customer",
        rating: 5,
        title: "Great catalogue item",
        body: "The product page was clear and the size information helped before checkout.",
        date: "2026-06-02",
        verified: true,
      },
    ],
  },
  "prod-pre-roll-001": {
    rating: 4.8,
    reviewCount: 96,
    reviews: [
      {
        id: "review-preroll-001-a",
        name: "Repeat Customer",
        rating: 5,
        title: "Convenient pack",
        body: "Good option for a quick order. The delivery status updates were clear.",
        date: "2026-06-05",
        verified: true,
      },
    ],
  },
  "prod-pre-roll-002": {
    rating: 4.6,
    reviewCount: 51,
    reviews: [
      {
        id: "review-preroll-002-a",
        name: "Pickup Customer",
        rating: 4,
        title: "Simple add-on item",
        body: "Useful as a smaller checkout item. Pickup flow was simple.",
        date: "2026-06-01",
        verified: true,
      },
    ],
  },
  "prod-edible-001": {
    rating: 4.9,
    reviewCount: 212,
    reviews: [
      {
        id: "review-edible-001-a",
        name: "Verified Customer",
        rating: 5,
        title: "Very clean packaging",
        body: "The product card, price and order flow felt professional and easy to understand.",
        date: "2026-06-05",
        verified: true,
      },
      {
        id: "review-edible-001-b",
        name: "Verified Buyer",
        rating: 5,
        title: "Great checkout experience",
        body: "I liked that the product information was simple and the delivery payment option was clear.",
        date: "2026-06-04",
        verified: true,
      },
    ],
  },
  "prod-edible-002": {
    rating: 4.7,
    reviewCount: 73,
    reviews: [
      {
        id: "review-edible-002-a",
        name: "Store Customer",
        rating: 5,
        title: "Premium product feel",
        body: "The page makes the item feel premium without being too busy.",
        date: "2026-06-02",
        verified: true,
      },
    ],
  },
  "prod-oil-001": {
    rating: 4.8,
    reviewCount: 141,
    reviews: [
      {
        id: "review-oil-001-a",
        name: "CBD Customer",
        rating: 5,
        title: "Clear product details",
        body: "The strength, size and brand information were easy to find.",
        date: "2026-06-03",
        verified: true,
      },
    ],
  },
  "prod-oil-002": {
    rating: 4.6,
    reviewCount: 67,
    reviews: [
      {
        id: "review-oil-002-a",
        name: "Night Profile Buyer",
        rating: 4,
        title: "Good information layout",
        body: "The product notes were clear and did not overpromise.",
        date: "2026-06-01",
        verified: true,
      },
    ],
  },
  "prod-vape-001": {
    rating: 4.7,
    reviewCount: 89,
    reviews: [
      {
        id: "review-vape-001-a",
        name: "Verified Buyer",
        rating: 5,
        title: "Fast delivery",
        body: "The order moved quickly from confirmed to out for delivery.",
        date: "2026-06-04",
        verified: true,
      },
    ],
  },
  "prod-vape-002": {
    rating: 4.5,
    reviewCount: 34,
    reviews: [
      {
        id: "review-vape-002-a",
        name: "Store Customer",
        rating: 4,
        title: "Looks promising",
        body: "A useful preview of what is coming soon to the store.",
        date: "2026-06-02",
        verified: true,
      },
    ],
  },
};

export function getProductReviewSummary(productId?: string): ProductReviewSummary {
  if (!productId) {
    return {
      rating: 4.8,
      reviewCount: 0,
      reviews: [],
    };
  }

  return (
    demoProductReviews[productId] ?? {
      rating: 4.8,
      reviewCount: 24,
      reviews: [],
    }
  );
}
