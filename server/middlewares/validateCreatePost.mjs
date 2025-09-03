const validateCreatePost = (req, res, next) => {

    //must include Title, Content, Category and Email
    if (!req.body.title) {
        return res.status(401).json({
            message: "กรุณาส่งข้อมูล Title ของโพสต์เข้ามาด้วย"
        })
    }

    if (!req.body.content) {
        return res.status(401).json({
            message: "กรุณาส่งข้อมูล Content ของโพสต์เข้ามาด้วย"
        })
    }

    if (!req.body.category) {
        return res.status(401).json({
            message: "กรุณาส่งข้อมูล Category ของโพสต์เข้ามาด้วย"
        })
    }

    if (!req.body.email) {
        return res.status(401).json({
            message: "กรุณาส่งข้อมูล Email ของโพสต์เข้ามาด้วย"
        })
    }

    //must be a valid email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
        return res.status(400).json({
            message: "รูปแบบ Email ไม่ถูกต้อง กรุณาส่งข้อมูล Email ที่มีรูปแบบที่ถูกต้อง"
        })
    }

    //valid category
    const allowedCategories = ["math", "english", "biology"];
    if (!allowedCategories.includes(req.body.category)) {
        return res.status(400).json({
            message: `Category ต้องเป็น ${allowedCategories.join(", ")} เท่านั้น`
        })
    }

    // Validate content length
    if (req.body.content.length < 500 || req.body.content.length > 1000) {
        return res.status(400).json({
            message: "Content ต้องมีความยาวอยู่ในระหว่าง 500 - 1000 ตัวอักษร"
        })
    }

    next();
}

export default validateCreatePost;