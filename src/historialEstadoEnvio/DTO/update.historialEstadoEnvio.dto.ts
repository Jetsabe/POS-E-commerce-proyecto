import { PartialType } from "@nestjs/swagger";
import { CreateHistorialEstadoEnvioDto } from "./create.historialEstadoEnvio.dto.js";


export class UpdateHistorialEstadoEnvioDto extends PartialType(CreateHistorialEstadoEnvioDto){}