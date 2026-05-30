import { model, Schema } from "mongoose";

// Content interface
export interface IContent {
    order: number;
    heading: string;
    description: string;
    list?: string[];

}

// Trends model
export interface ITrends {
    title: string;
    subHeading: string;
    description: string;
    content: IContent[]
}


const contentSchema = new Schema<ITrends>({
    title: {
        type: String,
        required: true,
    },
    subHeading: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    content: [{
        order: {
            type: Number,
            required: true,
        },
        heading: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        list: [String],

    }]

}, { timestamps: true });


const Trends = model<ITrends>('Trend', contentSchema);

export default Trends;