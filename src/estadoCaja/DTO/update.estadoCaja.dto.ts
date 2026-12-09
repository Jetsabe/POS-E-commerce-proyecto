import { PartialType } from "@nestjs/swagger";
import { CreateEstadoCajaDto } from "./create.estadoCaja.dto.js";

export class UpdateEstadoCajaDto extends PartialType(CreateEstadoCajaDto){}