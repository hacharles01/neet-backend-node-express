const Joi = require('joi');

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errorDetails
      });
    }
    
    next();
  };
};

// User validation schemas
const userSchemas = {
  register: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required(),
    phone: Joi.string().optional(),
    role: Joi.string().valid('ADMIN', 'NORMAL').default('NORMAL')
  }),
  
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),
  
  update: Joi.object({
    firstName: Joi.string().min(2).max(50).optional(),
    lastName: Joi.string().min(2).max(50).optional(),
    phone: Joi.string().optional(),
    avatar: Joi.string().optional()
  })
};

// Application validation schemas
const applicationSchemas = {
  create: Joi.object({
    registrationType: Joi.string().valid('KWIGA_IMYUGA', 'GUSHAKIRWA_AKAZI').required(),
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required(),
    nationalId: Joi.string().length(16).required(),
    gender: Joi.string().valid('GABO', 'GORE').required(),
    dateOfBirth: Joi.date().required(),
    telephone: Joi.string().required(),
    email: Joi.string().email().optional(),
    province: Joi.string().required(),
    district: Joi.string().required(),
    sector: Joi.string().required(),
    cell: Joi.string().required(),
    village: Joi.string().required(),
    educationLevel: Joi.string().required(),
    primarySkill: Joi.string().required(),
    secondarySkill: Joi.string().optional(),
    tertiarySkill: Joi.string().optional(),
    otherSkills: Joi.string().optional(),
    message: Joi.string().optional()
  }),
  
  updateStatus: Joi.object({
    status: Joi.string().valid('PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED').required(),
    message: Joi.string().optional()
  })
};

module.exports = {
  validateRequest,
  userSchemas,
  applicationSchemas
};
