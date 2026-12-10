import { PartialType } from "@nestjs/swagger";
import { CreateGarantiaDto } from "./create.garantia.dto.js";


export class UpdateGarantiaDto extends PartialType(CreateGarantiaDto){}