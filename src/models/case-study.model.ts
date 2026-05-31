import { Schema, model } from "mongoose";

interface ICaseStudyContent {
    order: number;
    title: string;
    description: string;
    list?: IList[];
}

interface IList {
    icon: string; // this will be svg icon name
    item: string;
}


interface ICaseStudy {
    title: string;
    subHeading: string;
    challenge: string;
    description: string;
    content: ICaseStudyContent[];
}


const CaseStudySchema = new Schema<ICaseStudy>({
    title: {
        type: String,
        required: true
    },
    subHeading: {
        type: String,
        required: true
    },
    challenge: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    content: [
        {
            order: {
                type: Number,
                required: true
            },
            title: {
                type: String,
                required: true
            },
            description: {
                type: String,
                required: true
            },
            list: [{
                item: {
                    type: String
                },
                icon: {
                    type: String
                }
            }]
        }
    ]
}, {
    timestamps: true
});

export default model("CaseStudy", CaseStudySchema);