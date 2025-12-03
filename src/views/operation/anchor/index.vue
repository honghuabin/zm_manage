<script setup lang="ts">
import { getAnchor } from "@/views/operation/anchor/utils/hook";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import { hasPerms } from "@/utils/auth";
import EditPen from "~icons/ep/edit-pen";
import { PureTableBar } from "@/components/RePureTableBar";
import { ref } from "vue";
import PureTable from "@pureadmin/table";
import Refresh from "~icons/ep/refresh";

defineOptions({
  name: "Anchor"
});
const tableRef = ref();
const formRef = ref();
const {
  form,
  loading,
  dataList,
  columns,
  pagination,
  onSearch,
  resetForm,
  openDialog,
  openForbiddenDialog,
  unForbidden,
  handlePublicAlbum,
  handlePrivateAlbum,
  handleCurrentChange,
  handleSizeChange
} = getAnchor();

function onFullscreen() {
  // 重置表格高度
  tableRef.value.setAdaptive();
}
</script>

<template>
  <div class="main">
    <el-form
      ref="formRef"
      :inline="true"
      :model="form"
      class="search-form bg-bg_color w-full pl-8 pt-[12px] overflow-auto"
    >
      <el-form-item label="uid：" prop="uid">
        <el-input
          v-model="form.uid"
          placeholder="请输入uid"
          clearable
          class="w-[180px]!"
        />
      </el-form-item>

      <el-form-item>
        <el-button
          type="primary"
          :icon="useRenderIcon('ri/search-line')"
          :loading="loading"
          @click="onSearch"
        >
          搜索
        </el-button>
        <el-button :icon="useRenderIcon(Refresh)" @click="resetForm(formRef)">
          重置
        </el-button>
      </el-form-item>
    </el-form>

    <PureTableBar
      title="主播管理"
      :columns="columns"
      :isExpandAll="false"
      :tableRef="tableRef?.getTableRef()"
      @refresh="onSearch"
      @fullscreen="onFullscreen"
    >
      <template v-slot="{ size, dynamicColumns }">
        <pure-table
          ref="tableRef"
          adaptive
          :adaptiveConfig="{ offsetBottom: 45 }"
          align-whole="center"
          row-key="id"
          showOverflowTooltip
          table-layout="auto"
          :loading="loading"
          :size="size"
          :data="dataList"
          :columns="dynamicColumns"
          :header-cell-style="{
            background: 'var(--el-fill-color-light)',
            color: 'var(--el-text-color-primary)'
          }"
          :pagination="{ ...pagination, size }"
          @page-size-change="handleSizeChange"
          @page-current-change="handleCurrentChange"
        >
          <template #operation="{ row }">
            <el-button
              v-if="hasPerms('anchor:update:btn')"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              @click="handlePublicAlbum(row)"
            >
              公开相册
            </el-button>
            <el-button
              v-if="hasPerms('anchor:update:btn')"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              @click="handlePrivateAlbum(row)"
            >
              私密相册
            </el-button>
            <el-button
              v-if="hasPerms('anchor:update:btn')"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              :icon="useRenderIcon(EditPen)"
              @click="openDialog('更新', row)"
            >
              更新
            </el-button>
            <el-button
              v-if="hasPerms('anchor:forbidden:btn') && row.status == 0"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              @click="openForbiddenDialog(row)"
            >
              封禁
            </el-button>
            <el-popconfirm
              v-if="hasPerms('anchor:unforbidden:btn') && row.status == 1"
              :title="`是否确认解除主播${row.nickname}的封禁`"
              @confirm="unForbidden(row)"
            >
              <template #reference>
                <el-button
                  class="reset-margin"
                  link
                  type="primary"
                  :size="size"
                >
                  解除封禁
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss"></style>
