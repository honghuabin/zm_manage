<script setup lang="ts">
import { getConfirmZone } from "@/views/operation/confirmZone/utils/hook";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import { hasPerms } from "@/utils/auth";
import EditPen from "~icons/ep/edit-pen";
import { PureTableBar } from "@/components/RePureTableBar";
import { ref } from "vue";
import PureTable from "@pureadmin/table";
import Refresh from "~icons/ep/refresh";

defineOptions({
  name: "ConfirmZone"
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
  pass,
  handleCurrentChange,
  handleSizeChange
} = getConfirmZone();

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
      <el-form-item label="uid" prop="uid">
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
      title="动态审核"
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
            <el-popconfirm
              v-if="hasPerms('confirmZone:pass:btn') && row.status == 0"
              :title="`是否确认通过${row.id}的这条动态`"
              @confirm="pass(row)"
            >
              <template #reference>
                <el-button
                  class="reset-margin"
                  link
                  type="primary"
                  :size="size"
                >
                  通过
                </el-button>
              </template>
            </el-popconfirm>
            <el-button
              v-if="hasPerms('confirmZone:refuse:btn') && row.status == 0"
              class="reset-margin"
              link
              type="primary"
              :size="size"
              @click="openDialog(row)"
            >
              拒绝
            </el-button>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss"></style>
