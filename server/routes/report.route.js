import express from 'express';
import { isAuthorize, verifyJWT } from '../middlewares/auth.middleware.js';
import { assignReportController, createReportController, deleteReportController, editReportController, getAllReportsController, getAssignReportsController, getReportsController, getSingleReportController, markReportCompleted } from '../controllers/report.controller.js';
import { upload } from '../middlewares/multer.js';


const router = express.Router();


// CREATE REPORT || POST 
router.post(
    '/create-report',
    verifyJWT,
    isAuthorize('citizen'),
    upload.single('image'),
    createReportController);



// GET REPORTS || GET
router.get('/get-reports',
    verifyJWT,
    getReportsController
);



// GET SINGLE REPORT || GET
router.get("/get-report/:reportID", verifyJWT, getSingleReportController);



// EDIT REPORT || PUT
router.put(
    "/edit-report/:reportID",
    verifyJWT,
    upload.single("image"),
    editReportController
);

// DELETE REPORT || DELETE
router.delete(
    "/delete-report/:reportID",
    verifyJWT,
    isAuthorize("citizen"),
    deleteReportController
);



// GET ALL REPORTS || GET
router.get(
    "/get-all-reports",
    verifyJWT,
    isAuthorize("admin"),
    getAllReportsController
)



// GET ASSIGN REPORT || GET
router.get(
    "/my-work",
    verifyJWT,
    isAuthorize("worker"),
    getAssignReportsController
)


// ASSIGN TO WORKER
router.put("/assign/:reportID",
    verifyJWT,
    isAuthorize("admin"),
    assignReportController
)


// MARK AS COMPLETED
router.post('/mark/:reportID/completed',
    verifyJWT,
    isAuthorize("worker"),
    upload.single('image'),
    markReportCompleted
)


export default router;
