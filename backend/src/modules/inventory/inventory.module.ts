import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { Branch } from '../org/entities/branch.entity'
import { Category } from './entities/category.entity'
import { Product } from './entities/product.entity'
import { ProductPackaging } from './entities/product-packaging.entity'
import { ProductStock } from './entities/product-stock.entity'
import { StockMovement } from './entities/stock-movement.entity'
import { StockMovementType } from './entities/stock-movement-type.entity'
import { CategoriesController } from './categories.controller'
import { CategoriesService } from './categories.service'
import { ProductsController } from './products.controller'
import { ProductsService } from './products.service'
import { StockMovementTypesController } from './stock-movement-types.controller'
import { StockMovementTypesService } from './stock-movement-types.service'
import { StockMovementsController } from './stock-movements.controller'
import { StockMovementsService } from './stock-movements.service'
import { ProductModifierGroup } from './entities/product-modifier-group.entity'
import { ProductModifierOption } from './entities/product-modifier-option.entity'
import { ProductModifierLink } from './entities/product-modifier-link.entity'
import { ProductModifiersController } from './product-modifiers.controller'
import { ProductModifiersService } from './product-modifiers.service'
import { ProductBundleComponent } from './entities/product-bundle-component.entity'
import { ProductBundlesController } from './product-bundles.controller'
import { ProductBundlesService } from './product-bundles.service'
// Demirbaş & Zimmet (fixed assets + custody).
import { Employee } from '../hr/entities/employee.entity'
import { Asset } from './entities/asset.entity'
import { AssetAssignment } from './entities/asset-assignment.entity'
import { AssetTransfer } from './entities/asset-transfer.entity'
import { AssetMaintenance } from './entities/asset-maintenance.entity'
import { AssetVehicleLog } from './entities/asset-vehicle-log.entity'
import { AssetsController } from './assets.controller'
import { AssetsService } from './assets.service'
import { AssetAssignmentsController } from './asset-assignments.controller'
import { AssetTransfersController } from './asset-transfers.controller'
import { AssetCustodyService } from './asset-custody.service'
import { AssetMaintenanceController } from './asset-maintenance.controller'
import { AssetMaintenanceService } from './asset-maintenance.service'
import { AssetVehicleLogsController } from './asset-vehicle-logs.controller'
import { AssetVehicleLogsService } from './asset-vehicle-logs.service'

// Envanter — product categories (a tree, with per-category custom field schemas)
// and products with packagings and per-branch stock. Branches are read here (as
// stock locations) so their repository is registered too. Served under
// /api/inventory/<resource>.
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Category,
      Product,
      ProductPackaging,
      ProductStock,
      StockMovement,
      StockMovementType,
      ProductModifierGroup,
      ProductModifierOption,
      ProductModifierLink,
      ProductBundleComponent,
      Branch,
      // Demirbaş & Zimmet entities (+ Employee borrowed read-only for zimmet).
      Asset,
      AssetAssignment,
      AssetTransfer,
      AssetMaintenance,
      AssetVehicleLog,
      Employee,
    ]),
  ],
  controllers: [
    CategoriesController,
    ProductsController,
    StockMovementTypesController,
    StockMovementsController,
    ProductModifiersController,
    ProductBundlesController,
    AssetsController,
    AssetAssignmentsController,
    AssetTransfersController,
    AssetMaintenanceController,
    AssetVehicleLogsController,
  ],
  providers: [
    CategoriesService,
    ProductsService,
    StockMovementTypesService,
    StockMovementsService,
    ProductModifiersService,
    ProductBundlesService,
    AssetsService,
    AssetCustodyService,
    AssetMaintenanceService,
    AssetVehicleLogsService,
  ],
  // Exported so other modules (e.g. stocktake) can post/reverse stock movements.
  exports: [StockMovementsService, StockMovementTypesService, ProductModifiersService],
})
export class InventoryModule {}
