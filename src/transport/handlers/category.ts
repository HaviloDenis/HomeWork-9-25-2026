import type { Request, Response } from "express";
import type { CategoryService } from "../../services/category/category.types.js";
import type { ErrorResponse } from "../dto/category/errors.js";
import type { CreateCategoryRequest } from "../dto/category/requests.js";
import type { CategoryResponse } from "../dto/category/responses.js";
import {
    BadRequestError,
    ConflictError,
    InvalidDataError,
    NotFoundError,
} from "../../shared/error.js";

export interface CategoryHandlers {
    getCategories(
        req: Request,
        res: Response<CategoryResponse[] | ErrorResponse>
    ): Promise<void>;

    getCategoryById(
        req: Request,
        res: Response<CategoryResponse | ErrorResponse>
    ): Promise<void>;

    createCategory(
        req: Request<{}, {}, CreateCategoryRequest>,
        res: Response<CategoryResponse | ErrorResponse>
    ): Promise<void>;
}

export function createCategoryHandler(
    categoryService: CategoryService
): CategoryHandlers {
    return {
        async getCategories(req, res) {
            const categories = await categoryService.getCategories();
            res.status(200).json(categories);
        },

        async getCategoryById(req, res) {
            const categoryId = Number(req.params.id);

            if (!Number.isInteger(categoryId) || categoryId <= 0) {
                throw new BadRequestError("id must be a positive integer");
            }

            const category = await categoryService.getCategoryById(categoryId);

            if (!category) {
                throw new NotFoundError("Category");
            }

            res.status(200).json(category);
        },

        async createCategory(req, res) {
            const body = req.body;

            if (body === null || typeof body !== "object" || Array.isArray(body)) {
                throw new InvalidDataError("Category");
            }

            const { name } = body;

            if (typeof name !== "string" || name.trim().length === 0) {
                throw new InvalidDataError("Category");
            }

            const category = await categoryService.createCategory({ name });

            if (!category) {
                throw new ConflictError("Category");
            }

            res.status(201).json(category);
        }
    };
}
