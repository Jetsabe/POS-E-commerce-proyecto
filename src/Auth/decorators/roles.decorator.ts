import { SetMetadata } from '@nestjs/common';
import { Role } from '../../../generated/prisma/enums.js'; 

export type AppRole = Role | 'CLIENTE';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: AppRole[]) => SetMetadata(ROLES_KEY, roles);
