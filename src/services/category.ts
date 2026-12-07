import type { CategoryRepository } from "../domain/category/repository.js";
import { ConflictError, NotFoundError } from "../shared/error.js";
import type { CategoryService, CreateCategoryInput } from "./category/category.types.js";

export function createCategoryService(repository: CategoryRepository): CategoryService {
    return {
        getCategories() {
            return repository.getAll();
        },
        async getCategoryById(id: number) {
            const category = await repository.getById(id);
            if (!category) throw new NotFoundError("Category");
            return category;
        },
        async createCategory(input: CreateCategoryInput) {
            const name = input.name.trim();
            const categories = await repository.getAll();
            const duplicate = categories.some(
                (category) => category.name.toLowerCase() === name.toLowerCase()
            );
            if (duplicate) {
                throw new ConflictError("Category");
            }
            return repository.createCategory({ name });
        }
    };
}
