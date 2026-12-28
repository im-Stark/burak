import { T } from '../libs/types/common';
import express, { Request, Response } from 'express';

const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => {
    try {
        res.send("Home Page")
        // send / json / redirect / end/ renderf 
    } catch (err) {
        console.log("Error, goHome:", err)
    }
};
restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("Login Page")
    } catch (err) {
        console.log("Error, getLogin:", err)
    }
};
restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("Signup Page")
    } catch (err) {
        console.log("Error, getSignup:", err)
    }
};
restaurantController.processLogin = (req: Request, res: Response) => {
    try {
        console.log('process Login')
        res.send("DONE")

    } catch (err) {
        console.log("Error, processLogin:", err)
    }
};

export default restaurantController;