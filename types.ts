export interface Order {
    id: number;
    name: string,
    slug: string,
    price: number,
    has_discount: string;
    discount: number,
    create_at: Date,
    images: File[],
    brand: {
      id: number,
      name: string,
      slug: string
    },
    catgory: {
      id: number, 
      name: string,
      slug: string
    }
  }

  export interface OrderExpanded {
    id: number;
    name: string,
    slug: string,
    desc: string,
    small_desc: string,
    sku: string,
    quantity: string,
    start_discount: string,
    end_discount: string,
    price: number,
    has_discount: string;
    discount: string,
    create_at: Date,
    images: File[],
    brand: {
      id: number,
      name: string,
      slug: string
    },
    category: {
      id: number, 
      name: string,
      slug: string
    }
  }