
export interface IProducts {
    id:          string;
    title:       string;
    price:       number;
    description: string;
    category:    string;
    image:       string;
    rating:      IproductsRating;
}

export interface IproductsRating {
    rate:  number;
    count: number;
}