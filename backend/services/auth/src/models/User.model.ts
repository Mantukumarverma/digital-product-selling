import mongoose from "mongoose";

interface ISocialLinks {
    twitter?: string;
    linkedin?: string;
    github?: string;
}


interface IPartnerProfile {
    slug?: string;
    bio?: string;
    websitelink?: string;
    socialLinks?: ISocialLinks;
}

interface PaymentDetails {
    method: "upi" | "bank" | "card";
    upiId?: string;
    accountNumber?: string;
    ifscCode?: string;
    cardNumber?: string;
    expiryDate?: string;
    cvv?: string;
}


export interface IUser extends Document {
    firebaseId: string;

    email: string;

    name: string;

    role: "admin" | "partner";

    IPartnerProfile: IPartnerProfile;

    PaymentDetails: PaymentDetails;

    totalSales: number;

    totalRevenue: number;

    isActive: boolean;

    createdAt: Date;

    updatedAt: Date;

}


const UserSchema = new mongoose.Schema<IUser>({
    firebaseId: {
         type: String, 
         required: true,
          unique: true,
          index: true
        
        },
    email: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "partner"],
        default: "partner"
    },  

    IPartnerProfile: {
        slug: {
            type: String,
            unique: true,
            sparse: true,
            index: true
        },
        bio: {
            type: String,
            default: ""
        },
        websitelink: {
            type: String
        },
        socialLinks: {
            twitter: {
                type: String
            },
            linkedin: {
                type: String   

            },
            github: {
                type: String
            }
        }
    },
    PaymentDetails: {
        method: {
            type: String,
            enum: ["upi", "bank", "card"],
             default: "upi"
        },
        upiId: {
            type: String
        },
        accountNumber: {
            type: String
        },
        ifscCode: {
            type: String
        },
        cardNumber: {
            type: String
        },
        expiryDate: {
            type: String
        },
        cvv: {
            type: String
        }
    },
    totalSales: {
        type: Number,
        default: 0
    },
    totalRevenue: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });


export const User = mongoose.model<IUser>("User", UserSchema);


